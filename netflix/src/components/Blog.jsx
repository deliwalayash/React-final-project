import React from 'react';


const postsData = [
  {
    id: 1,
    title: 'The Future of Streaming: AI-Powered Recommendations',
    excerpt: 'Dive into how Artificial Intelligence is revolutionizing the way we discover new movies and shows, making every viewing experience personalized.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4Oas4AVryBSkiAvOt7nE-qxUHckV0GCR_aQ&s', // Placeholder image
    author: 'Alex J.',
    date: 'Oct 28, 2025',
    tags: ['Tech', 'AI', 'Future'],
    featured: true,
  },
  {
    id: 2,
    title: 'Top 5 Horror Movies to Binge This Halloween',
    excerpt: 'Prepare for a scare with our curated list of must-watch horror films, from classics to modern masterpieces.',
    imageUrl: 'https://i.pinimg.com/736x/23/0a/c2/230ac29045df8a49e09684a087aec562.jpg', // Placeholder image
    author: 'Sarah K.',
    date: 'Oct 20, 2025',
    tags: ['Movies', 'Reviews', 'Horror'],
    featured: false,
  },
  {
    id: 3,
    title: 'Behind the Scenes: The Making of a Blockbuster VFX',
    excerpt: 'An exclusive look at the visual effects magic that brings your favorite action movies to life on screen.',
    imageUrl: 'https://img.freepik.com/premium-psd/trending-movie-poster-effect_501590-1129.jpg?semt=ais_hybrid&w=740&q=80', // Placeholder image
    author: 'Michael B.',
    date: 'Oct 15, 2025',
    tags: ['Behind The Scenes', 'VFX'],
    featured: false,
  },
  {
    id: 4,
    title: 'Series Spotlight: Why Black Phone 2 is the Talk of the Town',
    excerpt: 'A deep dive into the compelling narrative and chilling performances of the highly anticipated sequel.',
    imageUrl: 'https://www.tallengestore.com/cdn/shop/products/Joker_-_Put_On_A_Happy_Face_-_Joaquin_Phoenix_-_Hollywood_English_Movie_Poster_3_323b577e-3bbb-4080-ba96-c144869378a3.jpg?v=1579504974', // Placeholder image
    author: 'Emma R.',
    date: 'Oct 10, 2025',
    tags: ['Series', 'Reviews', 'Thriller'],
    featured: false,
  },
];

// Helper component for individual blog post cards
const BlogPostCard = ({ post }) => (
  <div className={`blog-post-card ${post.featured ? 'featured' : ''}`}>
    <img src={post.imageUrl} alt={post.title} className="post-image" />
    <div className="post-content">
      <h3 className="post-title">{post.title}</h3>
      <p className="post-excerpt">{post.excerpt}</p>
      <div className="post-meta">
        <span>By **{post.author}**</span> | <span>{post.date}</span>
      </div>
      <div className="post-tags">
        {post.tags.map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      <button className="read-more-btn">Read More</button>
    </div>
  </div>
);

const Blog = () => {
  const featuredPost = postsData.find(post => post.featured);
  const recentPosts = postsData.filter(post => !post.featured);

  return (
    <div className="blog-page-container">
      {/* Replace with your actual Header component */}
    
      {/* --- */}

      <main className="blog-content">
        <h1 className="page-title">🎬 Stream & Scribble| Our Blog</h1>

        {/* Featured Post Section */}
        {featuredPost && (
          <section className="featured-section">
            <h2 className="section-title">✨ Featured Article</h2>
            <BlogPostCard post={featuredPost} />
          </section>
        )}

        {/* Recent Posts Section */}
        <section className="recent-posts-section">
          <h2 className="section-title">🔥 Recent Posts</h2>
          <div className="posts-grid">
            {recentPosts.map(post => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </main>

      {/* Simple Footer Section */}
      <footer className="footer-placeholder">
        <p>© 2025 Netflix Clone Blog. All Rights Reserved. Built with React.</p>
      </footer>
    </div>
  );
};

export default Blog;