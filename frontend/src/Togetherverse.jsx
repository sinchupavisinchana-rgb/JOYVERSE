
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, Heart, MessageCircle, Plus, Search,
  Globe2, Gamepad2, Palette, Code2, Send,
  UserPlus, UserMinus, Sparkles
} from "lucide-react";

const initialCommunities = [
  {
    id: 1,
    name: "Gaming Legends",
    category: "Gaming",
    description: "Play games, share strategies and meet fellow gamers.",
    members: 1240,
    icon: Gamepad2,
    color: "purple"
  },
  {
    id: 2,
    name: "Creative Minds",
    category: "Creativity",
    description: "Share artwork, designs and creative inspiration.",
    members: 860,
    icon: Palette,
    color: "pink"
  },
  {
    id: 3,
    name: "Code Together",
    category: "Technology",
    description: "Discuss programming, projects and new technology.",
    members: 2150,
    icon: Code2,
    color: "blue"
  }
];

const initialPosts = [
  {
    id: 1,
    author: "Alex Morgan",
    community: "Gaming Legends",
    time: "12 minutes ago",
    content: "What is your favourite game of all time? Let's share some recommendations! 🎮",
    likes: 24,
    comments: ["Minecraft is my favourite!", "Definitely the Zelda series."],
    liked: false
  },
  {
    id: 2,
    author: "Sophia Lee",
    community: "Creative Minds",
    time: "35 minutes ago",
    content: "Finished a new digital artwork today. Keep creating and never stop experimenting! 🎨",
    likes: 42,
    comments: ["This looks amazing!", "Love the creativity!"],
    liked: false
  },
  {
    id: 3,
    author: "Daniel Kim",
    community: "Code Together",
    time: "1 hour ago",
    content: "Small reminder: Every expert programmer was once a beginner. Keep learning! 💻",
    likes: 36,
    comments: ["Needed this motivation!", "Well said!"],
    liked: false
  }
];

export default function Togetherverse() {
  const [communities, setCommunities] = useState(initialCommunities);
  const [joined, setJoined] = useState([1, 3]);
  const [posts, setPosts] = useState(initialPosts);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Discover");
  const [newPost, setNewPost] = useState("");
  const [commentInputs, setCommentInputs] = useState({});

  const filteredCommunities = communities.filter((community) =>
    `${community.name} ${community.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const toggleJoin = (id) => {
    setJoined((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const toggleLike = (postId) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1)
            }
          : post
      )
    );
  };

  const createPost = (event) => {
    event.preventDefault();
    if (!newPost.trim()) return;

    const post = {
      id: Date.now(),
      author: "You",
      community: "JOYVERSE Community",
      time: "Just now",
      content: newPost.trim(),
      likes: 0,
      comments: [],
      liked: false
    };

    setPosts((current) => [post, ...current]);
    setNewPost("");
    setActiveTab("Feed");
  };

  const addComment = (postId) => {
    const comment = commentInputs[postId]?.trim();
    if (!comment) return;

    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );

    setCommentInputs((current) => ({ ...current, [postId]: "" }));
  };

  const visiblePosts =
    activeTab === "My Communities"
      ? posts.filter((post) =>
          joined.some((id) =>
            communities.find((community) => community.id === id)?.name === post.community
          )
        )
      : posts;

  return (
    <div className="universe-page togetherverse-page">
      <div className="togetherverse-hero">
        <div>
          <span className="universe-eyebrow">
            <Globe2 size={15} /> YOUR SOCIAL UNIVERSE
          </span>
          <h1>TOGETHERVERSE</h1>
          <p>Connect with people. Share ideas. Create memories.</p>
        </div>
        <div className="togetherverse-hero-icon">
          <Users size={64} />
        </div>
      </div>

      <div className="togetherverse-stats">
        <div className="together-stat">
          <Users size={20} />
          <div><strong>{communities.length}</strong><span>Communities</span></div>
        </div>
        <div className="together-stat">
          <UserPlus size={20} />
          <div><strong>{joined.length}</strong><span>Joined</span></div>
        </div>
        <div className="together-stat">
          <MessageCircle size={20} />
          <div><strong>{posts.length}</strong><span>Community posts</span></div>
        </div>
      </div>

      <div className="togetherverse-tabs">
        {["Discover", "Feed", "My Communities"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab !== "Feed" && (
        <section className="togetherverse-section">
          <div className="togetherverse-section-heading">
            <div>
              <h2>{activeTab === "Discover" ? "Explore Communities" : "Your Communities"}</h2>
              <p>Find your people and join the conversation.</p>
            </div>
            <div className="together-search">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search communities..."
              />
            </div>
          </div>

          <div className="community-grid">
            {filteredCommunities
              .filter((community) =>
                activeTab === "My Communities" ? joined.includes(community.id) : true
              )
              .map((community) => {
                const Icon = community.icon;
                const isJoined = joined.includes(community.id);

                return (
                  <motion.div
                    className="community-card"
                    key={community.id}
                    whileHover={{ y: -5 }}
                  >
                    <div className={`community-icon ${community.color}`}>
                      <Icon size={27} />
                    </div>
                    <span className="community-category">{community.category}</span>
                    <h3>{community.name}</h3>
                    <p>{community.description}</p>
                    <div className="community-card-bottom">
                      <span><Users size={15} /> {community.members + (isJoined ? 1 : 0)} members</span>
                      <button
                        className={isJoined ? "joined-button" : "join-button"}
                        onClick={() => toggleJoin(community.id)}
                      >
                        {isJoined ? <><UserMinus size={15} /> Leave</> : <><UserPlus size={15} /> Join</>}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </section>
      )}

      <section className="togetherverse-section">
        <div className="togetherverse-section-heading">
          <div>
            <h2>{activeTab === "My Communities" ? "Community Activity" : "Community Feed"}</h2>
            <p>See what everyone is sharing.</p>
          </div>
          <span className="live-label"><span /> DEMO FEED</span>
        </div>

        <form className="together-create-post" onSubmit={createPost}>
          <div className="post-avatar">Y</div>
          <input
            value={newPost}
            onChange={(event) => setNewPost(event.target.value)}
            placeholder="Share something with the community..."
            maxLength={500}
          />
          <button type="submit" disabled={!newPost.trim()}>
            <Send size={17} /> Post
          </button>
        </form>

        <div className="together-post-list">
          {visiblePosts.map((post) => (
            <motion.article
              className="together-post-card"
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="post-heading">
                <div className="post-avatar">{post.author.charAt(0)}</div>
                <div className="post-author">
                  <strong>{post.author}</strong>
                  <span>{post.community} · {post.time}</span>
                </div>
              </div>

              <p className="post-content">{post.content}</p>

              <div className="post-actions">
                <button
                  className={post.liked ? "post-liked" : ""}
                  onClick={() => toggleLike(post.id)}
                >
                  <Heart size={17} fill={post.liked ? "currentColor" : "none"} />
                  {post.likes} Likes
                </button>
                <span><MessageCircle size={17} /> {post.comments.length} Comments</span>
              </div>

              <div className="post-comments">
                {post.comments.map((comment, index) => (
                  <div className="post-comment" key={`${post.id}-${index}`}>
                    <span className="comment-avatar">U</span>
                    <p>{comment}</p>
                  </div>
                ))}
              </div>

              <div className="comment-input-row">
                <input
                  value={commentInputs[post.id] || ""}
                  onChange={(event) =>
                    setCommentInputs((current) => ({
                      ...current,
                      [post.id]: event.target.value
                    }))
                  }
                  placeholder="Write a comment..."
                  maxLength={300}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addComment(post.id);
                    }
                  }}
                />
                <button onClick={() => addComment(post.id)} type="button">
                  <Send size={16} />
                </button>
              </div>
            </motion.article>
          ))}
          {visiblePosts.length === 0 && (
            <div className="together-empty">
              <Users size={35} />
              <h3>No community posts yet</h3>
              <p>Join a community to see its activity.</p>
            </div>
          )}
        </div>
      </section>

      <div className="togetherverse-note">
        <Sparkles size={17} />
        <span>Community preview: posts, likes and comments are stored locally in this demo.</span>
      </div>
    </div>
  );
}
