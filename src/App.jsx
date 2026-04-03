import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      {/* ส่วนหัวข้อ */}
      <h1 className="main-title">Movie List Section</h1>

      <section className="movie-list-section">
        {/* เปลี่ยนจาก <ul> เป็น <div> container เพื่อคุม Layout ใหญ่ */}
        <div className="movie-container">
          {movies.map((movie, movieIndex) => {
            return (
              // การ์ดหนังแต่ละเรื่อง
              <div key={movieIndex} className="movie-card">
                
                {/* ส่วนรูปภาพ */}
                <div className="movie-image-wrapper">
                  <img src={movie.image} alt={movie.title} className="movie-image" />
                </div>

                {/* ส่วนรายละเอียดข้อความ */}
                <div className="movie-details">
                  <h2 className="movie-title-text">
                    <span className="label">Title:</span> {movie.title}
                  </h2>
                  
                  <p className="movie-info">
                    <span className="label">Year:</span> {movie.year}
                  </p>
                  
                  <p className="movie-info">
                    <span className="label">Runtime:</span> {movie.runtime}
                  </p>
                  
                  {/* ส่วน Genres */}
                  <div className="movie-genres-wrapper">
                    <span className="label">Genres:</span>
                    <div className="genres-list">
                      {movie.genres.map((genre, genreIndex) => {
                        return (
                          <span key={genreIndex} className="genre-badge">
                            {genre}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  
                  {/* จัดการเรื่อง N/A ของเรตติ้ง */}
                  <p className="movie-info">
                    <span className="label">IMDB Ratings:</span> {movie.imdbRating || "N/A"}
                  </p>
                  
                  <p className="movie-info">
                    <span className="label">IMDB Votes:</span> {movie.imdbVotes || "N/A"}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default App;






// function App() {
//   return (
  
//     <div className="App">
//     {/* ส่วนหัวข้อของหน้าเว็บ */}
//     <h1>Movie List Section</h1>

//       <section className="movie-list-section">
//         {/* Render Movie Lists Here */}

//         {/* ส่วนของรายการภาพยนตร์ */}
//         <div className="movie-container">
//           {movies.map((movie, movieIndex) => {
//             return(

//               {/*การ์ดหนังแต่ละเรื่อง*/}
        
//               <div key={movieIndex} className="movie-card">

//               {/* ส่วนรูปภาพ*/}
//               <div className="movie-image-wrapper">
//               <img src={movie.image} alt={movie.title} className="movie-image"></img>
//               </div>

//               {/* ส่วนข้อมูลหนัง*/}
//               <div className="movie-info-wrapper">
//                 <div className="movie-title">{movie.title}</div>
//                 <div className="movie-year">{movie.year}</div>
//                 <div className="movie-runtime">{movie.runtime}</div>
//                 <div className="movie-genre">
//                   {movie.genres.map((genre, genreIndex) => {
//               return <span key={genreIndex}> {genre}</span>
//             })}
//                 </div>
//                 <div className="movie-imdb-rating">{movie.imdbRating}</div>
//                 <div className="movie-imdb-votes">{movie.imdbVotes}</div>
//               </div>
//               </div>

//             )
//             </div>
//           })}
//         </div>
//       </section>
//     </div>
//   );
// }

// export default App;
