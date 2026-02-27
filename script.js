const friendsData = {
    1: ['ali mohammad'],
    2: ['ali adrah'],
    3: ['humam daghmeh'],
    4: ['kaswara al ali'],
    5: ['aows ali', 'husain hasan', 'zaher']
};

function addFriend() {
    const nameInput = document.getElementById('friend-name');
    const rankSelect = document.getElementById('friend-rank');
    const name = nameInput.value.trim();
    const rank = rankSelect.value;

    if (name === '') {
        alert('Please enter a friend\'s name.');
        return;
    }

    friendsData[rank].push(name);

    // Clear the input
    nameInput.value = '';

    // Optional: Show a confirmation
    alert(`${name} added to Rank ${rank}!`);
}

document.addEventListener('DOMContentLoaded', function () {
    const rankItems = document.querySelectorAll('.rank-item');

    rankItems.forEach(item => {
        item.addEventListener('click', revealFriends);
    });
});

function revealFriends(e) {
    const rankItem = e.currentTarget;
    const rank = rankItem.dataset.rank;
    const friendsList = rankItem.querySelector('.friends-list');

    // Clear existing
    friendsList.innerHTML = '';

    // Add friends with animation based on stupidity level
    friendsData[rank].forEach((name, index) => {
        const friendItem = document.createElement('li');
        friendItem.className = 'friend-item';
        friendItem.textContent = name;
        friendItem.classList.add(`stupidity-level-${rank}`);

        friendsList.appendChild(friendItem);
    });
}
