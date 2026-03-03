document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('applicationForm');
    const responseMessage = document.getElementById('responseMessage');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const data = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            contact: form.contact.value.trim()
        };

        // Simple front-end validation
        if (!data.name || !data.email || !/\d{10}/.test(data.contact)) {
            showMessage('Please fill out all fields correctly.', true);
            return;
        }

        // In a real application you might send this data to a server:
        // await fetch('/api/apply', { method: 'POST', body: JSON.stringify(data) });

        showMessage('Thank you! Your application has been recorded.', false);
        form.reset();
    });

    function showMessage(msg, isError) {
        responseMessage.textContent = msg;
        responseMessage.className = isError ? '' : '';
        responseMessage.classList.remove('hidden');
        responseMessage.style.color = isError ? '#ffa5a5' : '#a5ffa5';
    }
});