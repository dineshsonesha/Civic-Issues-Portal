import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { MapPin, Image as ImageIcon, User, Mail, Phone, CheckCircle, Shield } from "lucide-react";
import api from "../api/axios";
import { IssueMetadataBadges, IssueSeverityPanel } from "../components/issues/IssueBadges";
import { useAuth } from "../context/AuthContext";

function Step({ active, label }) {
  return (
    <div className="flex items-center gap-4">
      <div className={`h-2 w-2 rounded-full ${active ? "bg-blue-700" : "bg-slate-300"}`} />
      <span className={`text-sm ${active ? "text-slate-800" : "text-slate-500"}`}>{label}</span>
    </div>
  );
}

export default function IssueDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [issue, setIssue] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");
  const [ratingState, setRatingState] = useState({ rating: 5, review: "" });
  const [ratings, setRatings] = useState({ average: null, total: 0, items: [] });
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    const requests = [
      api.get(`/issues/${id}`).then((res) => setIssue(res.data)).catch(() => setIssue(null)),
    ];

    if (user) {
      requests.push(
        api.get(`/issues/${id}/comments`).then((res) => setComments(res.data)).catch(() => setComments([])),
      );
      requests.push(
        api.get(`/issues/${id}/ratings`).then((res) => setRatings(res.data)).catch(() => setRatings({ average: null, total: 0, items: [] })),
      );
    } else {
      setComments([]);
      setRatings({ average: null, total: 0, items: [] });
    }

    Promise.all(requests).finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [id, user]);

  const statusOrder = useMemo(() => ["pending", "in_progress", "resolved"], []);
  const statusIndex = statusOrder.indexOf(issue?.status || "pending");

  const postComment = async () => {
    if (!user || !comment.trim()) return;
    await api.post(`/issues/${id}/comments`, { comment });
    setComment("");
    load();
  };

  const postRating = async () => {
    if (!user) return;
    await api.post(`/issues/${id}/ratings`, ratingState);
    load();
  };

  if (loading) {
    return <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm">Loading issue details...</div>;
  }

  if (!issue) {
    return <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm">Issue not found or has been deleted.</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-800">{issue.title}</h1>
        <p className="mt-3 text-slate-600">{issue.description}</p>

        {/* Metadata Badges */}
        <div className="mt-6">
          <IssueMetadataBadges
            severity={issue.severity}
            frequency={issue.frequency}
            status={issue.status}
          />
        </div>

        {/* Basic Info Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs text-slate-600">Category</p>
            <p className="mt-1 font-medium text-slate-800 capitalize">{issue.category?.replace(/_/g, " ")}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs text-slate-600">Reporter</p>
            <p className="mt-1 font-medium text-slate-800">{issue.reporter_name || "Anonymous"}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs text-slate-600">Reported</p>
            <p className="mt-1 font-medium text-slate-800">
              {new Date(issue.created_at).toLocaleDateString()}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs text-slate-600">Issue ID</p>
            <p className="mt-1 font-medium text-slate-800">#{issue.id}</p>
          </div>
        </div>
      </section>

      {/* Severity Panel */}
      <IssueSeverityPanel severity={issue.severity} category={issue.category} />

      {/* Location Section */}
      {issue.latitude && issue.longitude && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-slate-800">Location</h2>
          </div>
          <div className="space-y-2 text-sm">
            <p><span className="text-slate-600">Coordinates:</span> <span className="font-mono text-slate-800">{parseFloat(issue.latitude).toFixed(6)}, {parseFloat(issue.longitude).toFixed(6)}</span></p>
            {issue.address && <p><span className="text-slate-600">Address:</span> <span className="text-slate-800">{issue.address}</span></p>}
          </div>
        </section>
      )}

      {/* Image Section */}
      {issue.image && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <ImageIcon className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-slate-800">Evidence Photo</h2>
          </div>
          <img
            src={issue.image}
            alt="Issue evidence"
            className="h-96 w-full rounded-lg object-cover border border-slate-200"
          />
        </section>
      )}

      {/* Reporter Contact Info (if available and consent given) */}
      {(issue.contact_name || issue.contact_phone || issue.contact_email) && (
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <User className="h-5 w-5 text-slate-600" />
            <h2 className="text-lg font-semibold text-slate-800">Reporter Contact Information</h2>
          </div>
          <div className="space-y-3 text-sm">
            {issue.contact_name && (
              <p className="flex items-center gap-2">
                <User className="h-4 w-4 text-slate-400" />
                <span className="text-slate-800">{issue.contact_name}</span>
              </p>
            )}
            {issue.contact_phone && (
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-slate-400" />
                <span className="text-slate-800">{issue.contact_phone}</span>
              </p>
            )}
            {issue.contact_email && (
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-400" />
                <span className="text-slate-800">{issue.contact_email}</span>
              </p>
            )}
            {issue.consent_followup && (
              <div className="flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-200 p-2 mt-3">
                <CheckCircle className="h-4 w-4 text-blue-600" />
                <span className="text-xs text-blue-700">Open to follow-up contact</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Status Tracking */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Status Timeline</h2>
        <div className="flex flex-col gap-4">
          <Step active={statusIndex >= 0} label="Pending - Awaiting review and assessment" />
          <Step active={statusIndex >= 1} label="In Progress - Resolution work actively underway" />
          <Step active={statusIndex >= 2} label="Resolved - Issue has been successfully closed" />
        </div>
      </section>

      {/* Comments Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Updates & Comments</h2>
        {user ? (
          <div className="flex gap-3 mb-6">
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment or suggestion..."
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              onClick={postComment}
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800"
            >
              Post
            </button>
          </div>
        ) : (
          <p className="mb-5 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">
            Sign in to post comments and feedback.
          </p>
        )}

        {comments.length > 0 ? (
          <div className="flex flex-col gap-3">
            {comments.map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {item.role === 'admin' && <Shield size={14} className="text-blue-600" />}
                    <p className={`font-medium ${item.role === 'admin' ? 'text-blue-900' : 'text-slate-800'}`}>
                      {item.role === "admin" ? "Municipal Authority" : item.name}
                    </p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${item.role === 'admin' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                    {item.role === 'admin' ? 'Official' : item.role}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{item.comment}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {new Date(item.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">No comments yet. Be the first to comment!</p>
        )}
      </section>

      {/* Rating Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Community Feedback</h2>
        <p className="text-sm text-slate-600 mb-4">
          Average Rating: <span className="font-semibold text-slate-800">
            {ratings.average ? Number(ratings.average).toFixed(1) : "N/A"}
          </span> ({ratings.total} {ratings.total === 1 ? "rating" : "ratings"})
        </p>

        {user && issue.status === "resolved" && (
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 mb-4">
            <h3 className="font-medium text-blue-900 mb-3">Share Your Experience</h3>
            <div className="flex flex-col gap-3">
              <select
                value={ratingState.rating}
                onChange={(e) => setRatingState((s) => ({ ...s, rating: Number(e.target.value) }))}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value={5}>⭐⭐⭐⭐⭐ Excellent - Issue fully resolved</option>
                <option value={4}>⭐⭐⭐⭐ Good - Mostly resolved</option>
                <option value={3}>⭐⭐⭐ Average - Partially resolved</option>
                <option value={2}>⭐⭐ Poor - Not well resolved</option>
                <option value={1}>⭐ Very Poor - Not resolved at all</option>
              </select>
              <textarea
                value={ratingState.review}
                onChange={(e) => setRatingState((s) => ({ ...s, review: e.target.value }))}
                rows={3}
                placeholder="Tell us about the resolution quality..."
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={postRating}
                className="w-fit rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800"
              >
                Submit Rating
              </button>
            </div>
          </div>
        )}

        {ratings.items && ratings.items.length > 0 && (
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-slate-200">
            <p className="text-sm font-medium text-slate-800">Recent Feedback</p>
            {ratings.items.slice(0, 5).map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{"⭐".repeat(item.rating)}</span>
                  <span className="text-xs text-slate-500">{item.name}</span>
                </div>
                {item.comment && <p className="text-sm text-slate-700">{item.comment}</p>}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
