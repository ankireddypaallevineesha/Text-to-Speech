document.getElementById('text-form').addEventListener('submit', function(event) {
    const text = document.querySelector('textarea[name="text"]').value;
    const file = document.querySelector('input[name="file"]').files.length;

    // Validate input
    if (!text && file === 0) {
        event.preventDefault();
        alert('Please enter text or upload a file.');
        return; // Exit the function
    }

    event.preventDefault(); // Prevent default form submission
    const formData = new FormData(this);

    fetch('/speak', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.blob();
    })
    .then(audioBlob => {
        const audioUrl = window.URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        audio.play();

        // Delay deletion by letting audio play for its duration before sending a delete request
        audio.onended = () => {
            console.log("Audio finished playing.");
            // You could also implement a logic to clean up the file on the server here, if required
        };
    })
    .catch(error => console.error('Error:', error));
});
document.getElementById('text-form').addEventListener('submit', function(event) {
    const text = document.querySelector('textarea[name="text"]').value;
    const file = document.querySelector('input[name="file"]').files.length;

    // Validate input
    if (!text && file === 0) {
        event.preventDefault(); // Prevent form submission
        alert('Please enter text or upload a file.'); // Alert user
        return; // Exit the function
    }

    // If all validations are passed, the form will submit
});
function updateFileName(input) {
    let fileNameDisplay = document.getElementById('file-name');
    if (input.files.length > 0) {
        fileNameDisplay.textContent = input.files[0].name; // Show the name of the uploaded file
    } else {
        fileNameDisplay.textContent = 'No file chosen';
    }
}