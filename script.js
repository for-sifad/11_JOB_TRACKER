let currentTab = 'all';

function showJobs(selected) {
    currentTab = selected;
    const jobTags = document.querySelectorAll('.tag');
    const tags = [...jobTags];

    let newJobs = tags;

    if (selected === 'all') {
        const jobs = document.getElementsByTagName('article');
        for (const job of jobs) {
            job.style.display = 'none';
        };

        for (const job of newJobs) {
            const applications = job.parentElement;
            applications.style.display = 'block';
        };
    };

    const interviwedJobs = tags.filter(job => job.innerText.toLowerCase() == 'Interview'.toLowerCase());

    if (selected === 'interview') {
        const jobs = document.getElementsByTagName('article');
        for (const job of jobs) {
            job.style.display = 'none';
        };

        for (const job of interviwedJobs) {
            const applications = job.parentElement;
            applications.style.display = 'block';
        };
    };

    const rejectedJobs = tags.filter(job => job.innerText.toLowerCase() == 'Rejected'.toLowerCase());

    if (selected === 'rejected') {
        const jobs = document.getElementsByTagName('article');
        for (const job of jobs) {
            job.style.display = 'none';
        };

        for (const job of rejectedJobs) {
            const applications = job.parentElement;
            applications.style.display = 'block';
        };
    };

    const buttons = document.querySelectorAll('#tabs button');

    for (const button of buttons) {
        button.classList.remove(
            'bg-blue-600',
            'text-white',
            'shadow-sm',
            'shadow-blue-600/25'
        );

        button.classList.add(
            'bg-white',
            'text-slate-500',
            'border',
            'border-slate-200'
        );
    };

    const activeBtn = document.getElementById(selected);

    activeBtn.classList.remove(
        'bg-white',
        'text-slate-500',
        'border',
        'border-slate-200'
    );

    activeBtn.classList.add(
        'bg-blue-600',
        'text-white',
        'shadow-sm',
        'shadow-blue-600/25'
    );

    smallRightCount(currentTab);
};

function countArticles() {
    const articles = document.querySelectorAll('#articles article');
    const articlesArray = [...articles];
    const allArticles = articlesArray.length;

    const interviewArray = articlesArray.filter(article => article.querySelector('.tag').innerText.toLowerCase() == 'Interview'.toLowerCase());
    const interview = interviewArray.length;

    const rejectedArray = articlesArray.filter(article => article.querySelector('.tag').innerText.toLowerCase() == 'Rejected'.toLowerCase());
    const rejected = rejectedArray.length;

    document.getElementById('total').innerText = allArticles;
    document.getElementById('interview-count').innerText = interview;
    document.getElementById('rejected-count').innerText = rejected;
};

function changeStatus(classname, status) {
    const buttons = document.getElementsByClassName(classname);

    for (const btn of buttons) {
        btn.addEventListener('click', function (e) {
            const tag = e.target.parentElement.parentElement.querySelector('.tag');
            tag.innerText = status;
            countArticles();
            showJobs(currentTab);
        });
    };
};

function smallRightCount(currentTab) {
    const count = document.getElementById('small-jobs-count');

    const articles = document.querySelectorAll('#articles article');
    const articlesArray = [...articles];
    const allArticles = articlesArray.length;

    const interviewArray = articlesArray.filter(article => article.querySelector('.tag').innerText.toLowerCase() == 'Interview'.toLowerCase());
    const interview = interviewArray.length;

    const rejectedArray = articlesArray.filter(article => article.querySelector('.tag').innerText.toLowerCase() == 'Rejected'.toLowerCase());
    const rejected = rejectedArray.length;

    if (currentTab === 'all') {
        count.innerText = allArticles + ' Jobs';
    } else if (currentTab === 'interview') {
        count.innerText = interview + ' jobs';
    } else {
        count.innerText = rejected + ' Jobs';
    }
};

function deleteJobs() {
    const deleteBtns = document.getElementsByClassName('delete');

    for (const btn of deleteBtns) {
        btn.addEventListener('click', function (e) {
            const deleteArticle = e.target.closest('article');
            deleteArticle.remove();
            countArticles();
            showJobs(currentTab);
        });
    };
};


showJobs('all');
countArticles();
changeStatus('make-interview', 'Interview');
changeStatus('make-rejected', 'Rejected');
deleteJobs();