document.addEventListener('DOMContentLoaded', () => {
    const logoutButton = document.querySelector('.logout-btn');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            // Implement logout logic here
            alert('Logging out...');
            // Redirect to login page or home page after logout
            // window.location.href = 'login.html';
        });
    }

    document.querySelectorAll('.profile-link').forEach(link => {
        link.addEventListener('click', (e) => {
            // You can add routing logic here based on the link's text or a data attribute
            // For now, they just navigate to '#' as defined in HTML
        });
    });
});