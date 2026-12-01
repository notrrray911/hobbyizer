// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Анимация появления элементов
    const animatedElements = document.querySelectorAll('.feature-card, .idea-card');

    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';

        setTimeout(() => {
            element.style.transition = 'opacity 0.5s, transform 0.5s';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Обработка форм с подтверждением
    const forms = document.querySelectorAll('form[data-confirm]');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const message = this.getAttribute('data-confirm');
            if (message && !confirm(message)) {
                e.preventDefault();
            }
        });
    });

    // Динамическое обновление счетчиков
    const voteButtons = document.querySelectorAll('.vote-btn');
    voteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const ideaId = this.dataset.id;
            const counter = document.querySelector(`.votes-count[data-id="${ideaId}"]`);

            if (counter) {
                let current = parseInt(counter.textContent);
                counter.textContent = current + 1;

                // Визуальная обратная связь
                this.innerHTML = '<i class="fas fa-check"></i> Голос учтен';
                this.disabled = true;
                this.classList.add('voted');
            }
        });
    });
});

// Функция для копирования текста
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Текст скопирован в буфер обмена!');
    }).catch(err => {
        console.error('Ошибка копирования: ', err);
    });
}

// Показ уведомлений
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Фильтрация идей на клиенте
function filterIdeas(filterType, value) {
    const ideaCards = document.querySelectorAll('.idea-card');

    ideaCards.forEach(card => {
        const cardValue = card.dataset[filterType];

        if (value === '' || cardValue === value) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Анимация загрузки
function showLoading(element) {
    const loader = document.createElement('div');
    loader.className = 'loading-spinner';
    loader.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

    element.innerHTML = '';
    element.appendChild(loader);
    element.style.textAlign = 'center';
    element.style.padding = '40px';
}


function voteIdea(ideaId) {
    fetch(`/vote/${ideaId}`, { method: 'POST' })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const button = document.querySelector(`button[data-idea-id="${ideaId}"]`);
                if (!button) return;

                if (data.voted) {
                    button.innerHTML = `<i class="fas fa-heart"></i> ${data.votes}`;
                } else {
                    button.innerHTML = `<i class="far fa-heart"></i> ${data.votes}`;
                }
            }
        })
        .catch(error => {
            console.error('Ошибка голосования:', error);
            showToast('Не удалось отправить голос', 'error');
        });
}

// Получить текущие сохранённые ID из localStorage
function getSavedIdeas() {
    try {
        const saved = localStorage.getItem('savedIdeas');
        return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch (e) {
        console.error('Ошибка чтения savedIdeas:', e);
        return new Set();
    }
}

// Сохранить массив в localStorage
function saveSavedIdeas(idsSet) {
    try {
        localStorage.setItem('savedIdeas', JSON.stringify([...idsSet]));
    } catch (e) {
        console.error('Ошибка сохранения savedIdeas:', e);
        showToast('Не удалось сохранить коллекцию', 'error');
    }
}


function toggleSaveIdea(ideaId) {
    const saved = getSavedIdeas();
    const button = document.querySelector(`button[data-idea-id="${ideaId}"].save-btn`);
    if (!button) return;

    if (saved.has(ideaId)) {
        saved.delete(ideaId);
        button.innerHTML = '<i class="far fa-bookmark"></i> Сохранить';
        button.classList.remove('saved');
        showToast('Идея удалена из коллекции', 'info');
    } else {
        saved.add(ideaId);
        button.innerHTML = '<i class="fas fa-bookmark"></i> Сохранено';
        button.classList.add('saved');
        showToast('Идея сохранена!', 'success');
    }

    saveSavedIdeas(saved);
    // Обновить страницу /collection
    window.dispatchEvent(new Event('savedIdeasChanged'));
}


// Обновить все кнопки на странице
function updateSaveButtons() {
    const saved = getSavedIdeas();
    document.querySelectorAll('.save-btn').forEach(button => {
        const ideaId = parseInt(button.getAttribute('data-idea-id'));
        if (saved.has(ideaId)) {
            button.innerHTML = '<i class="fas fa-bookmark"></i> Сохранено';
            button.classList.add('saved');
        } else {
            button.innerHTML = '<i class="far fa-bookmark"></i> Сохранить';
            button.classList.remove('saved');
        }
    });
}

// Слушатель изменений в других вкладках
window.addEventListener('storage', (e) => {
    if (e.key === 'savedIdeas') {
        updateSaveButtons();
    }
});

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', updateSaveButtons);