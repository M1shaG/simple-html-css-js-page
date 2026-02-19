window.addEventListener('DOMContentLoaded', (event) => {
    const imageSection = document.getElementById('imageGallery');
    const imageBtn = document.getElementById('imageBtn');
    const signUpForm = document.getElementById('sign-up');


    const allGenres = [...new Set(images.map(image => image.genre))];
    
    // Display the validation form when the sign up button is clicked

    signUpForm.addEventListener('click', (event) => {
        validationForm.style.display = 'block';
    });
    const validationForm = document.getElementById('validationForm');

    // Validate the form when the submit button is clicked

    validationForm.addEventListener('submit', (event) => { 
        event.preventDefault();

        document.querySelectorAll(".error").forEach(function(errorDiv) {
            errorDiv.textContent = "";
        });

        isValid = true;

        const name = document.getElementById("name").value.trim();

        if (name === "") {
            document.getElementById("nameError").textContent = "Name is required";
            isValid = false;
        }

        const email = document.getElementById("email").value.trim();
        if (email === "") {
            document.getElementById("emailError").textContent = "Email is required";
            isValid = false;
        } else if (!email.includes("@")) {
            document.getElementById("emailError").textContent = "Email is invalid";
            isValid = false;
        }

        const date = document.getElementById("date").value;
        if (date === "") {
            document.getElementById("dateError").textContent = "Date is required";
            isValid = false;
        }

        const month = document.getElementById("month").value.trim();
        if (month === "") {
            document.getElementById("monthError").textContent = "Month is required";
            isValid = false;
        } else if (month < 1 || month > 12) {
            document.getElementById("monthError").textContent = "Month is invalid";
            isValid = false;
        }

        if(isValid) {
            validationForm.submit();
        }
    });
    
    // Create a dropdown list for sorting the images

    function sortListGenerate() {
        const genreItem = document.createElement('div');
    
        const sortList = document.createElement('select');
        const sortOptions = ['Publication Date', 'Title', 'Author'];
        sortList.id = 'sort-list';
        genreItem.appendChild(sortList);

        sortOptions.forEach(option => {
            const sortOption = document.createElement('option');
            sortOption.value = option;
            sortOption.textContent = option;
            sortList.appendChild(sortOption);
        })
        imageBtn.appendChild(genreItem);
    }

    sortListGenerate();

    // Create a function to create the image elements

    function createElement(image) {
        const imageItem = document.createElement('div');
        const img = document.createElement('img');
        const imgTitle = document.createElement('h4');
        const imgGenre = document.createElement('p');
        const imgDate = document.createElement('p');
        const imgAuthor = document.createElement('p');

        imageItem.classList.add('image-item');
        imgTitle.classList.add('image-title');
        img.src = `images/${image.img_id}.jpg`;
        img.width = 261;
        img.height = 146;
        imgTitle.textContent = image.title;
        imgGenre.textContent = `Genre: ${image.genre}`;
        imgDate.textContent = `Published: ${image.publication_date}`;
        imgAuthor.textContent = `By ${image.author}`;

        imageItem.appendChild(img);
        imageItem.appendChild(imgTitle);
        imageItem.appendChild(imgGenre);
        imageItem.appendChild(imgDate);
        imageItem.appendChild(imgAuthor);
        imageSection.appendChild(imageItem);
    }


    // Create a function to render the images

    function render(imageArray) {
        imageSection.innerHTML = '';
        imageArray.forEach(image => {
            createElement(image);
        });
    }
    const sortedImages = images.sort((a, b) => new Date(a.publication_date) - new Date(b.publication_date));
    render(sortedImages);

    const sortList = document.getElementById('sort-list');

    // Sorting images based on the selected option
    sortList.addEventListener('change', (event) => {

        const selectedOption = event.target.value;;

        let sortedImage;

        switch(selectedOption) {
            case 'Title': 
              sortedImage = images.sort((a, b) => a.title.localeCompare(b.title));
              render(sortedImage);
              break;
            case 'Publication Date':
              sortedImage = images.sort((a, b) => new Date(a.publication_date) - new Date(b.publication_date));
              render(sortedImage);
              break;
            case 'Author':
              sortedImage = images.sort((a, b) => a.author.localeCompare(b.author));
              render(sortedImage);
              break;
          }
    });

    /*jQuery*/


    // Make a buttons to filter images by genre
   $("#genres").append('<button id="genreButtonAll" value="All">All</button>');

    $.each(allGenres,function(index, value) {
        $("#genres").append('<button id="genreButton'+value+'" value="'+value+'">'+value+'</button>');
    });


    // Buttons functionality to filter images by genre
    $("#genres").on('click', 'button[id^="genreButton"]', function() {
        var buttonValue = $(this).val();  
        if(buttonValue === 'All') {
            $('.image-item').show();
        } else {
            $('.image-item').hide();
            $('.image-item').filter(function() {
                return $(this).find('p').text().includes(buttonValue);
            }).show();
        }
    });
});
