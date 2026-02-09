"use client";

import Link from "next/link";

const posts = [
  { img: "https://via.placeholder.com/360x270", date: "21 Dec, 2021", comments: 12, title: "Public Health By Allowing California Order", excerpt: "Alienum phaedrum toquatoeu, vis detraxit iculis eiex petenis in mei Mei an peri sl gra an peri sl graecis vix apernihil." },
  { img: "https://via.placeholder.com/360x270", date: "21 Dec, 2021", comments: 12, title: "Public Health By Allowing California Order", excerpt: "Alienum phaedrum toquatoeu, vis detraxit iculis eiex petenis in mei Mei an peri sl gra an peri sl graecis vix apernihil." },
  { img: "https://via.placeholder.com/360x270", date: "21 Dec, 2021", comments: 12, title: "Public Health By Allowing California Order", excerpt: "Alienum phaedrum toquatoeu, vis detraxit iculis eiex petenis in mei Mei an peri sl gra an peri sl graecis vix apernihil." },
];

export default function BlogSection() {
  return (
    <section className="gap blog">
      <div className="container">
        <div className="heading">
          <img src="https://via.placeholder.com/50x65" alt="Heading" />
          <p>Scandoulous Things Jesus did in his Ministry</p>
          <h2>Recent Articles</h2>
        </div>
        <div className="row justify-content-center">
          {posts.map((post, i) => (
            <div key={i} className="col-lg-4 col-md-6 col-sm-12">
              <div className="blog-meta" data-aos="fade-up" data-aos-delay={400 + i * 100} data-aos-duration={600 + i * 200}>
                <figure>
                  <img className="img-fluid" src={post.img} alt={`Blog ${i + 1}`} />
                </figure>
                <ul>
                  <li className="date">{post.date}</li>
                  <li><img src="/assets/images/message.svg" alt="Message" />{post.comments}</li>
                </ul>
                <Link href="/blog-detail" className="font-bold">{post.title}</Link>
                <p>{post.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="d-flex justify-content-center loadmore">
          <Link href="/blog" className="theme-btn">View All Posts</Link>
        </div>
      </div>
    </section>
  );
}
