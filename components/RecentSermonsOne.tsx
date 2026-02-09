"use client";

import Link from "next/link";

const sermons = [
  { img: "https://via.placeholder.com/610x360", author: "Jorge karri", date: "Nov 19, 2021", title: "Spiritually Reborn As parent's Children", excerpt: "Lorem ipsum dolor sit amet, consectetur adipi elit, sed totam rem ape eaque ipsa quae ab illo e ipsa quae ab ille ab illo inventore.", audio: "/assets/music/audio-4.mp3", video: "/assets/videos/video.mp4" },
  { img: "https://via.placeholder.com/610x360", author: "Jorge karri", date: "Nov 19, 2021", title: "Spiritually Reborn As parent's Children", excerpt: "Lorem ipsum dolor sit amet, consectetur adipi elit, sed totam rem ape eaque ipsa quae ab illo e ipsa quae ab ille ab illo inventore.", audio: "/assets/music/audio-2.mp3", video: "/assets/videos/video.mp4" },
  { img: "https://via.placeholder.com/610x360", author: "Jorge karri", date: "Nov 19, 2021", title: "Spiritually Reborn As parent's Children", excerpt: "Lorem ipsum dolor sit amet, consectetur adipi elit, sed totam rem ape eaque ipsa quae ab illo e ipsa quae ab ille ab illo inventore.", audio: "/assets/music/audio-3.mp3", video: "/assets/videos/video.mp4" },
];

export default function RecentSermonsOne() {
  return (
    <section className="gap light-bg recent-sermon-one">
      <div className="container">
        <div className="heading">
          <img src="https://via.placeholder.com/50x65" alt="Heading" />
          <p>Scandoulous Things Jesus did in his Ministry</p>
          <h2>Recent Sermons</h2>
        </div>
        <div className="row">
          {sermons.map((s, i) => (
            <div key={i} className="sermon" data-aos="zoom-in-right" data-aos-duration="1000">
              <div className="sermon-img">
                <div className="sermon-media">
                  <img src={s.img} alt="Sermon" />
                  <video controls>
                    <source src={s.video} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="audio-player style2">
                    <audio controls>
                      <source src={s.audio} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                </div>
                <ul>
                  <li><a className="s_audio" href="#"><img src="/assets/images/music-note.svg" alt="volume" /></a></li>
                  <li><a className="s_video" href="#"><img src="/assets/images/play-button-2.svg" alt="Play" /></a></li>
                  <li><a className="s_pdf" href="#"><img src="/assets/images/book.svg" alt="Book" /></a></li>
                  <li><a className="s_music" href="#"><img src="/assets/images/download.svg" alt="download" /></a></li>
                </ul>
              </div>
              <div className="sermon-data">
                <ul>
                  <li>{s.author}</li>
                  <li>{s.date}</li>
                </ul>
                <h3><Link href="/sermon-detail">{s.title}</Link></h3>
                <p>{s.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="d-flex justify-content-center loadmore">
          <Link href="/sermons" className="theme-btn">Load More</Link>
        </div>
      </div>
    </section>
  );
}
