function playMood(mood) {
  const youtubeLinks = {
    happy: "https://www.youtube.com/embed/nfH0pa0VSBI",
     sad:  "https://www.youtube.com/embed/kvrWEZH5ycI",
    chill: "https://www.youtube.com/embed/d8DKbrYUbFA",
    study: "https://www.youtube.com/embed/MP0Vuf0IOQ0"


  };

  // Show YouTube player
  document.getElementById("playlist").innerHTML = `
    <iframe width="560" height="315" src="${youtubeLinks[mood]}" 
      frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
  `;
}
