"use client";

export default function LiveStream() {
  return (
    <section className="gap no-bottom live-stream">
      <div className="container">
        <div className="heading">
          <img src="https://via.placeholder.com/50x65" alt="Heading" />
          <p>Scandoulous Things Jesus did in his Ministry</p>
          <h2>Watch our Live Stream</h2>
        </div>
        <div className="row">
          <div className="audio-player">
            <audio id="myAudio" controls>
              <source id="source-audio" src="/assets/music/audio-1.mp3" type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
            <div className="player-ctn" data-aos="fade-up" data-aos-duration="1000">
              <div className="audio-run">
                <div className="parallax" style={{ backgroundImage: "url(https://via.placeholder.com/1170x315)" }} />
                <div className="btn-ctn">
                  <div className="btn-action first-btn next-prev">
                    <i className="fas fa-step-backward" />
                  </div>
                  <div className="btn-action">
                    <i className="fas fa-play" id="icon-play" />
                    <i className="fas fa-pause" id="icon-pause" style={{ display: "none" }} />
                  </div>
                  <div className="btn-action next-prev">
                    <i className="fas fa-step-forward" />
                  </div>
                  <div className="btn-mute" id="toggleMute">
                    <i id="icon-vol-up" className="fas fa-volume-up" />
                    <i id="icon-vol-mute" className="fas fa-volume-mute" style={{ display: "none" }} />
                  </div>
                </div>
                <div className="infos-ctn">
                  <div className="timer">00:00</div>
                  <div className="title" />
                  <div className="duration">00:00</div>
                </div>
                <div id="myProgress">
                  <div id="myBar" />
                </div>
              </div>
              <div className="playlist-ctn" data-aos="fade-up" data-aos-duration="1500" />
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-center loadmore">
          <a href="#" className="theme-btn">View All Playlist</a>
        </div>
      </div>
    </section>
  );
}
