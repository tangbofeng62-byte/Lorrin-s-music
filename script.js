// 获取DOM元素
const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progress = document.querySelector('.progress');
const progressBar = document.querySelector('.progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const currentSongEl = document.getElementById('current-song');
const currentArtistEl = document.getElementById('current-artist');
const albumCovers = document.querySelectorAll('.album');

// 歌曲数据
const songs = [
    {
        title: '不称职的天才',
        artist: '王以太',
        src: 'music/genius.mp3'
    },
    {
        title: '焦虑',
        artist: 'Asen',
        src: 'music/anxiety.mp3'
    }
];

let currentSongIndex = 0;
let isPlaying = false;

// 播放歌曲函数
function playSong(index) {
    if (index < 0) index = songs.length - 1;
    if (index >= songs.length) index = 0;

    currentSongIndex = index;
    const song = songs[currentSongIndex];

    audioPlayer.src = song.src;
    currentSongEl.textContent = song.title;
    currentArtistEl.textContent = song.artist;

    // 添加播放动画到当前专辑封面
    albumCovers.forEach((album, i) => {
        if (i === currentSongIndex) {
            album.classList.add('playing');
        } else {
            album.classList.remove('playing');
        }
    });

    audioPlayer.play();
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
}

// 暂停歌曲函数
function pauseSong() {
    audioPlayer.pause();
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
}

// 事件监听器
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        // 如果当前没有加载歌曲，则加载第一首
        if (!audioPlayer.src) {
            playSong(0);
        } else {
            audioPlayer.play();
            isPlaying = true;
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
    }
});

prevBtn.addEventListener('click', () => {
    playSong(currentSongIndex - 1);
});

nextBtn.addEventListener('click', () => {
    playSong(currentSongIndex + 1);
});

// 专辑封面点击事件
albumCovers.forEach((album, index) => {
    album.addEventListener('click', () => {
        playSong(index);
    });
});

// 进度条更新
audioPlayer.addEventListener('timeupdate', () => {
    const { duration, currentTime } = audioPlayer;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // 更新时间显示
    const currentMinutes = Math.floor(currentTime / 60);
    const currentSeconds = Math.floor(currentTime % 60);
    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? '0' : ''}${currentSeconds}`;

    if (!durationEl.textContent || isNaN(duration)) {
        const durationMinutes = Math.floor(duration / 60);
        const durationSeconds = Math.floor(duration % 60);
        durationEl.textContent = `${durationMinutes}:${durationSeconds < 10 ? '0' : ''}${durationSeconds}`;
    }
});

// 点击进度条跳转
progressBar.addEventListener('click', (e) => {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;

    audioPlayer.currentTime = (clickX / width) * duration;
});

// 歌曲结束时自动播放下一首
audioPlayer.addEventListener('ended', () => {
    playSong(currentSongIndex + 1);
});