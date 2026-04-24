
document.addEventListener('DOMContentLoaded', () => {
    const findJobTab = document.getElementById('find-job-tab');
    const postJobTab = document.getElementById('post-job-tab');
    const findJobSection = document.getElementById('find-job-section');
    const postJobSection = document.getElementById('post-job-section');

    findJobTab.addEventListener('click', () => {
        findJobTab.classList.add('active');
        postJobTab.classList.remove('active');
        findJobSection.classList.remove('hidden');
        postJobSection.classList.add('hidden');
    });

    postJobTab.addEventListener('click', () => {
        postJobTab.classList.add('active');
        findJobTab.classList.remove('active');
        postJobSection.classList.remove('hidden');
        findJobSection.classList.add('hidden');
    });
});
