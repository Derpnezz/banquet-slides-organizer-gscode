function alignImagesOnAllSlidesIfSameSize() {
  // Get the active presentation
  var presentation = SlidesApp.getActivePresentation();
  
  // Get all slides in the presentation
  var slides = presentation.getSlides();
  
  // Loop through each slide
  slides.forEach(function(slide) {
    // Get all the images on the current slide
    var images = slide.getImages();
    
    // Check if there are exactly two images on the slide
    if (images.length === 2) {
      // Get the first and second image
      var image1 = images[0];
      var image2 = images[1];
      
      // Get the dimensions of the images
      var image1Width = image1.getWidth();
      var image1Height = image1.getHeight();
      var image2Width = image2.getWidth();
      var image2Height = image2.getHeight();
      
      // Check if the images have the same width and height
      if ((image1Width < image1Height) && (image2Width < image2Height)) {
        // Define the x-axis positions (in points)
        var xPosition1 = 2.5 * 72; // 2.5 inches converted to points (1 inch = 72 points)
        var xPosition2 = 7.5 * 72; // 7.5 inches converted to points
        
        // Calculate the center position for the first image
        var image1CenterX = xPosition1 - (image1Width / 2);
        
        // Calculate the center position for the second image
        var image2CenterX = xPosition2 - (image2Width / 2);
        
        // Set the position of the first image
        image1.setLeft(image1CenterX);
        
        // Set the position of the second image
        image2.setLeft(image2CenterX);
      } else {
        // Log a warning if the images are not the same size
        console.warn("Slide " + (slides.indexOf(slide) + 1) + ": Images are not the same size. Skipping alignment.");
      }
    } else {
      // Log a warning if there are not exactly two images on the slide
      console.warn("Slide " + (slides.indexOf(slide) + 1) + " does not have exactly two images. Skipping.");
    }
  });
}
