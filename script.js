// --- TÜM HTML ELEMENTLERİNİ SEÇME ---

// Genel
const video = document.getElementById('background-video');
const audio = document.getElementById('mainAudio');
const taskbarCat = document.getElementById('taskbar-cat');

// Pencereler
const playerWindow = document.getElementById('player-window');
const countdownWindow = document.getElementById('countdown-window');
const messageModal = document.getElementById('messageModal');
const playlistWindow = document.getElementById('playlist-window');
const birtcastWindow = document.getElementById('birtcast-window');
const pomodoroWindow = document.getElementById('pomodoro-window');
const secretWindow = document.getElementById('secret-window');
const secretPinWindow = document.getElementById('secret-pin-window');
const weatherWindow = document.getElementById('weather-window');
const settingsWindow = document.getElementById('settings-window');

// Görev Çubuğu
const openWindowsContainer = document.getElementById('open-windows-container');

// Başlat Menüsü
const startBtn = document.getElementById('start-btn');
const startMenu = document.getElementById('start-menu');
const startMenuBirtcastBtn = document.getElementById('start-menu-birtcast');

// Masaüstü İkonları
const iconCountdown = document.getElementById('icon-countdown');
const iconPlayer = document.getElementById('icon-player');
const messageButton = document.getElementById('messageButton');
const iconPlaylist = document.getElementById('icon-playlist');
const iconDrive = document.getElementById('icon-drive');
const iconPomodoro = document.getElementById('icon-pomodoro');
const iconSecretPin = document.getElementById('icon-secret-pin');
const iconWeather = document.getElementById('icon-weather');
const iconSettings = document.getElementById('icon-settings');

// Pencere Kontrol Butonları
const closePlayerBtn = document.getElementById('close-player-btn');
const minPlayerBtn = document.getElementById('min-player-btn');
const closeCountdownBtn = document.getElementById('close-countdown-btn');
const minCountdownBtn = document.getElementById('min-countdown-btn');
const closeModalButton = document.getElementById('closeModalButton');
const closePlaylistBtn = document.getElementById('close-playlist-btn');
const minPlaylistBtn = document.getElementById('min-playlist-btn');
const closeBirtcastBtn = document.getElementById('close-birtcast-btn');
const minBirtcastBtn = document.getElementById('min-birtcast-btn');
const closePomodoroBtn = document.getElementById('close-pomodoro-btn');
const minPomodoroBtn = document.getElementById('min-pomodoro-btn');
const closeSecretBtn = document.getElementById('close-secret-btn');
const closeSecretPinBtn = document.getElementById('close-secret-pin-btn');
const minSecretPinBtn = document.getElementById('min-secret-pin-btn'); 
const closeWeatherBtn = document.getElementById('close-weather-btn');
const minWeatherBtn = document.getElementById('min-weather-btn');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const minSettingsBtn = document.getElementById('min-settings-btn');

// Müzik Çalar (Player Penceresi İçi)
const albumArt = document.getElementById('albumArt');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const playPauseButton = document.getElementById('playPauseButton');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const volumeSlider = document.getElementById('volumeSlider');
const playlistButtons = document.querySelectorAll('.pl-button');
const playIcon = 'fa-play';
const pauseIcon = 'fa-pause';
const tabMusic = document.getElementById('tab-music');
const tabNotes = document.getElementById('tab-notes');
const musicViewContent = document.getElementById('music-view-content');
const notesViewContent = document.getElementById('notes-view-content');
const notesTextArea = document.getElementById('notesTextArea');
const saveNotesButton = document.getElementById('saveNotesButton');
const saveStatus = document.getElementById('saveStatus');

// Şarkı Listesi Penceresi İçi
const playlistViewTabs = document.querySelectorAll('.playlist-view-tabs .tab-button');
const songListContent = document.getElementById('song-list-content');
const birtcastIframe = document.getElementById('birtcast-iframe');

// Geri Sayım (Countdown Penceresi İçi)
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownEl = document.getElementById('countdown');

// Pomodoro Penceresi İçi
const pomodoroTimerDisplay = document.getElementById('pomodoro-timer-display');
const pomodoroStartBtn = document.getElementById('pomodoro-start');
const pomodoroPauseBtn = document.getElementById('pomodoro-pause');
const pomodoroResetBtn = document.getElementById('pomodoro-reset');
const treeCountDisplay = document.getElementById('tree-count-display');
const pomodoroMinutesInput = document.getElementById('pomodoro-minutes');

// Gizli Pin Penceresi İçi
const pinEntryScreen = document.getElementById('pin-entry-screen');
const pinSuccessScreen = document.getElementById('pin-success-screen');
const pinInput = document.getElementById('pin-input');
const pinSubmitBtn = document.getElementById('pin-submit-btn');
const pinError = document.getElementById('pin-error');

// Hava Durumu (Weather Penceresi İçi)
const weatherDisplayIcon = document.getElementById('weather-display-icon');
const weatherDescription = document.getElementById('weather-description');
const weatherTemp = document.getElementById('weather-temp');
const weatherHumidity = document.getElementById('weather-humidity');
const weatherWind = document.getElementById('weather-wind');
const weatherLastUpdate = document.getElementById('weather-last-update');
const refreshWeatherBtn = document.getElementById('refresh-weather-btn');

// Ayarlar Penceresi İçi (Tema)
const themeSelector = document.getElementById('theme-selector');
const applyThemeBtn = document.getElementById('apply-theme-btn');
const resetThemeBtn = document.getElementById('reset-theme-btn');

// Saat/Tarih Elementleri
const taskbarTime = document.getElementById('taskbar-time');
const taskbarDate = document.getElementById('taskbar-date');

// --- API SABİTLERİ ---
const API_KEY = '2cdb1446d48505d7f3a7b0bdf401bd1d'; 
const CITY_ID = '2643743'; // İzmit, Kocaeli ID'si
const API_URL = `https://api.openweathermap.org/data/2.5/weather?id=${CITY_ID}&appid=${API_KEY}&units=metric&lang=tr`;

// --- TEMA VERİLERİ (GÜNCELLENDİ) ---
const THEMES = {
    classic: {
        '--color-desktop-bg': '#008080',
        '--color-window-bg': '#c0c0c0', // Klasik Gri
        '--color-light-border': '#dfdfdf',
        '--color-dark-border': '#404040',
        '--color-header-start': '#000080',
        '--color-header-end': '#1084D8',
        '--color-focus': '#808080',
        '--color-text-primary': '#000000',
        '--color-text-header': '#ffffff',
    },
    contrast: {
        '--color-desktop-bg': '#000000',
        '--color-window-bg': '#000000', // SİYAH GÖREV ÇUBUĞU
        '--color-light-border': '#00ff00', // Yeşil Sınırlar
        '--color-dark-border': '#008800',
        '--color-header-start': '#000000',
        '--color-header-end': '#00aa00',
        '--color-focus': '#004400',
        '--color-text-primary': '#00ff00', // Yeşil Yazı
        '--color-text-header': '#00ff00',
    },
    rose: {
        '--color-desktop-bg': '#ffc0cb',
        '--color-window-bg': '#ffe4e1', // AÇIK PEMBE GÖREV ÇUBUĞU
        '--color-light-border': '#fff0f5',
        '--color-dark-border': '#db7093',
        '--color-header-start': '#c71585',
        '--color-header-end': '#ff69b4',
        '--color-focus': '#ffb6c1',
        '--color-text-primary': '#4a0e2e',
        '--color-text-header': '#ffffff',
    },
    forest: {
        '--color-desktop-bg': '#2e8b57',
        '--color-window-bg': '#8fbc8f', // AÇIK YEŞİL GÖREV ÇUBUĞU
        '--color-light-border': '#c1ffc1',
        '--color-dark-border': '#006400',
        '--color-header-start': '#006400',
        '--color-header-end': '#228b22',
        '--color-focus': '#556b2f',
        '--color-text-primary': '#003300',
        '--color-text-header': '#ffffff',
    },
    ocean: {
        '--color-desktop-bg': '#000080',
        '--color-window-bg': '#87ceeb', // GÖKYÜZÜ MAVİSİ GÖREV ÇUBUĞU
        '--color-light-border': '#b0e0e6',
        '--color-dark-border': '#4682b4',
        '--color-header-start': '#191970',
        '--color-header-end': '#4169e1',
        '--color-focus': '#4682b4',
        '--color-text-primary': '#000033',
        '--color-text-header': '#ffffff',
    },
    warm: {
        '--color-desktop-bg': '#8b4513',
        '--color-window-bg': '#deb887', // AÇIK KAHVE GÖREV ÇUBUĞU
        '--color-light-border': '#ffdead',
        '--color-dark-border': '#8b4500',
        '--color-header-start': '#8b0000',
        '--color-header-end': '#d2691e',
        '--color-focus': '#cd853f',
        '--color-text-primary': '#3e1c00',
        '--color-text-header': '#ffffff',
    }
};
let currentTheme = localStorage.getItem('currentTheme') || 'classic';
const root = document.documentElement; 


// --- VERİLER (PLAYLISTLER TAM HALİ) ---
const anaListe = [
    { title: "Bossa Nova On the Sand", artist: "失", src: "Bossa Nova On the Sand [it_HRIA9BKA].mp3", cover: "kedi4.jpg" },
    { title: "Before spring ends", artist: "在春天消失之前", src: "Before spring ends（在春天消失之前） [y0rANZHhrRY].mp3", cover: "kedi5.jpg" },
    { title: "190304-08", artist: "Hideyuki Hashimoto", src: "190304-08 [3FmH7GOjHPI].mp3", cover: "kedi6.jpg" },
    { title: "among the clouds", artist: "Aqualina", src: "among the clouds [jxvLGh4ZqvI].mp3", cover: "kedi7.jpg" },
    { title: "Alone time", artist: "Monkey BGM", src: "Alone time [GnPnX43-aqk].mp3", cover: "kedi8.jpg" },
    { title: "Color Me Blue", artist: "Akane", src: "Color Me Blue [YguvZnzjrsU].mpd", cover: "kedi9.jpg" },
    { title: "Amore mio aiutami (Main Theme)", artist: "Piero Piccioni", src: "Amore mio aiutami (Main Theme) [hG4fpefx1a0].mp3", cover: "kedi10.jpg" },
    { title: "Cries of whispers", artist: "Jiso Lee", src: "Cries of whispers [o5CxL3CJmaM].mp3", cover: "kedi11.jpg" },
    { title: "Absent Haven", artist: "Pianza", src: "Absent Haven [0cIS0oMZSAE].mp3", cover: "kedi12.jpg" },
    { title: "Amore mio aiutami (Dream Version)", artist: "Piero Piccioni", src: "Amore mio aiutami (Dream Version) [1JTndrLHHt8].mp3", cover: "kedi13.jpg" },
    { title: "Dolci Ricordi", artist: "Jacob LaValle", src: "Dolci Ricordi [s0EWWpGnxJs].mp3", cover: "kedi14.jpg" },
    { title: "In This Way", artist: "Jacob LaValle", src: "In This Way [vGwYXYAfjx4].mp3", cover: "kedi15.jpg" },
    { title: "Merry-Go-Round of Life (Piano)", artist: "Howl's Moving Castle", src: "Howl's Moving Castle Theme： Merry-Go-Round of Life (Piano) [gWMhgp9V7zI].mp3", cover: "kedi16.jpg" },
    { title: "may flowers", artist: "Aqulina", src: "may flowers [SfGAXMgmZWg].mp3", cover: "kedi17.jpg" },
    { title: "Mariage d'Amour (II)", artist: "Pianovus", src: "Mariage d'Amour (II) [SoGm7P1PBMo].mp3", cover: "kedi18.jpg" },
    { title: "Manhattan", artist: "Vince Giordano", src: "Manhattan [W2Mb-KWIP5M].mp3", cover: "kedi19.jpg" },
    { title: "Merry Go Round of Life", artist: "Howl's Moving Castle", src: "Merry Go Round of Life (From Howl's Moving Castle) [2cBqIOfED24].mp3", cover: "kedi21.jpg" },
    { title: "Meander", artist: "Jacob LaValle", src: "Meander [ctoBQFSSm3Q].mp3", cover: "kedi22.jpg" },
    { title: "Mia & Sebastian's Theme (Piano)", artist: "La La Land", src: "Mia & Sebastian's Theme (arr. for Piano) [lulmfoic__0].mp3", cover: "kedi23.jpg" },
    { title: "The Last Dance", artist: "Peter Gundry", src: "The Last Dance [EIHI3LVosM4].mp3", cover: "kedi24.jpg" },
    { title: "rises the moon", artist: "Hollie Allen", src: "rises the moon [-ABzhOE3mP8].mp3", cover: "kedi25.jpg" },
    { title: "Somewhere in Between", artist: "Jacob LaValle", src: "Somewhere in Between [z_IjnF4lu-g].mp3", cover: "kedi26.jpg" },
    { title: "Violino", artist: "Pierro Piccioni", src: "Violino [piqqucAf67c].mp3", cover: "kedi27.jpg" },
    { title: "Waterfall", artist: "James Quinn", src: "Waterfall [io8w2qusfXw].mp3", cover: "kedi28.jpg" },
    { title: "fish in the pool", artist: "Hekuto Pascal", src: "fish in the pool・花屋敷 [ge-OARWV9sE].mp3", cover: "kedi29.jpg" },
    { title: "La petite fille de la mer", artist: "Vangelis", src: "sarki.mp3", cover: "kedi1.jpg" },
    { title: "Dream A Little Dream of Me", artist: "The Mamas & The Papas", src: "sarki1.mp3", cover: "kedi2.jpg" },
];
const enerjikListe = [
    { title: "80", artist: "Son Feci Bisiklet", src: "sarki5.mp3", cover: "kedi6.jpg" },
    { title: "Bikinisinde Astronomi", artist: "Son Feci Bisiklet", src: "sarki6.mp3", cover: "kedi7.jpg" },
    { title: "Bu kız", artist: "Son Feci Bisiklet", src: "sarki7.mp3", cover: "kedi8.jpg" },
    { title: "Çikolata", artist: "Son Feci Bisiklet", src: "sarki8.mp3", cover: "kedi9.jpg" },
    { title: "Fare", artist: "Son Feci Bisiklet", src: "sarki9.mp3", cover: "kedi10.jpg" },
    { title: "Galiba Sevmiyorlar", artist: "Son Feci Bisiklet", src: "sarki10.mp3", cover: "kedi11.jpg" },
    { title: "Gece", artist: "Son Feci Bisiklet", src: "sarki11.mp3", cover: "kedi12.jpg" },
    { title: "İ.K.O", artist: "Son Feci Bisiklet", src: "sarki12.mp3", cover: "kedi13.jpg" },
    { title: "İt Gibi", artist: "Son Feci Bisiklet", src: "sarki13.mp3", cover: "kedi14.jpg" },
    { title: "Kapris", artist: "Son Feci Bisiklet", src: "sarki14.mp3", cover: "kedi15.jpg" },
    { title: "Manidar", artist: "Son Feci Bisiklet", src: "sarki15.mp3", cover: "kedi16.jpg" },
    { title: "Modern Zamanlar", artist: "Son Feci Bisiklet", src: "sarki16.mp3", cover: "kedi17.jpg" },
    { title: "Pazar ve Ertesi", artist: "Son Feci Bisiklet", src: "sarki17.mp3", cover: "kedi18.jpg" },
    { title: "Rahatsız Vals", artist: "Son Feci Bisiklet", src: "sarki18.mp3", cover: "kedi19.jpg" },
    { title: "Her Gece Rüyalar Torbacısı", artist: "Son Feci Bisiklet", src: "sarki19.mp3", cover: "kedi20.jpg" },
    { title: "Telefon", artist: "Son Feci Bisiklet", src: "sarki20.mp3", cover: "kedi21.jpg" },
    { title: "Teslim Tesellüm", artist: "Son Feci Bisiklet", src: "sarki21.mp3", cover: "kedi22.jpg" },
    { title: "Uyku", artist: "Son Feci Bisiklet", src: "sarki22.mp3", cover: "kedi23.jpg" },
    { title: "Ütopya", artist: "Son Feci Bisiklet", src: "sarki23.mp3", cover: "kedi24.jpg" },
    { title: "Gece", artist: "Son Feci Bisiklet", src: "sarki24.mp3", cover: "kedi25.jpg" },
    { title: "Zaman Yok", artist: "Son Feci Bisiklet", src: "sarki25.mp3", cover: "kedi26.jpg" }, 
    { title: "Kaybediyorum Yeniden", artist: "Yaşlı Amca", src: "sarki2.mp3", cover: "kedi3.jpg" },
    { title: "Rüyalarda Buruşmuşum", artist: "Adamlar", src: "sarki3.mp3", cover: "kedi5.jpg" },
];


let currentPlaylist = anaListe;
let currentSongIndex = 0; 
let currentZIndex = 10; 
let musicStarted = false;

// Pomodoro Değişkenleri
let pomodoroInterval = null;
let pomodoroTime = 25 * 60;
let isPomodoroRunning = false;
let pomodoroCompleted = false; 
let treeCount = 0;

// GİZLİ PİN (eki eki dürt en uc -> 2 2 4 3)
const SECRET_PIN = "2243";


// --- PENCERE YÖNETİMİ FONKSİYONLARI ---

function openWindow(win, tabId, tabName) {
    const existingTab = document.getElementById(tabId);
    
    // Bazı pencereler görev çubuğunda sekme göstesin
    const isTabRequired = !['tab-message', 'tab-secret', 'tab-secret-pin'].includes(tabId);

    if (existingTab) {
        if (win.classList.contains('hidden')) {
            win.classList.remove('hidden');
        }
        bringToFront(win);
    } else {
        win.classList.remove('hidden');
        bringToFront(win);
        
        if (isTabRequired) {
            const tab = document.createElement('button');
            tab.id = tabId;
            tab.className = 'taskbar-tab';
            tab.innerHTML = tabName;
            
            tab.addEventListener('click', () => {
                if (win.classList.contains('hidden')) {
                    win.classList.remove('hidden');
                }
                bringToFront(win);
            });
            
            openWindowsContainer.appendChild(tab);
        }
    }

    if (win.id === 'player-window' && !musicStarted) {
        loadSong(currentSongIndex);
        forcePlay();
    }
    
    if (win.id === 'playlist-window') {
        const activePlayerList = playlistButtons[0].classList.contains('active') ? 'anaListe' : 'enerjik';
        populatePlaylist(activePlayerList);
        playlistViewTabs.forEach(btn => {
             btn.classList.toggle('active', btn.dataset.list === activePlayerList);
        });
    }

    if (win.id === 'birtcast-window') {
        birtcastIframe.src = "https://www.youtube.com/embed/OtYvQJakHDg?start=176"; 
    }
    
    if (win.id === 'weather-window') {
        updateWeather(); // API çağrısı
    }
    
    if (win.id === 'settings-window') {
         // Ayarlar penceresi açıldığında mevcut temayı seçili hale getir
         const currentRadio = document.querySelector(`input[name="theme"][value="${currentTheme}"]`);
         if(currentRadio) currentRadio.checked = true;
    }
}

function closeWindow(win, tabId) {
    win.classList.add('hidden');
    const tab = document.getElementById(tabId);
    if (tab) {
        tab.remove();
    }
    if (win.id === 'player-window') {
        audio.pause();
        updatePlayPauseIcon(false);
        musicStarted = false;
    }
    if (win.id === 'birtcast-window') {
        birtcastIframe.src = "about:blank";
    }
    if (win.id === 'pomodoro-window') {
        resetPomodoro(true);
    }
    if (win.id === 'secret-pin-window') {
        resetPinWindow();
    }
}

function minimizeWindow(win) {
    win.classList.add('hidden');
}

function bringToFront(win) {
    win.style.zIndex = ++currentZIndex;
}

function makeDraggable(element, header, isWindow = false) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    let isDragging = false;

    header.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
        e = e || window.event;
        
        if (e.target.classList.contains('control-btn')) {
            return; 
        }

        e.preventDefault(); 
        isDragging = false;
        if (isWindow) bringToFront(element);

        const iframe = element.querySelector('iframe');
        if (iframe) {
            iframe.style.pointerEvents = 'none';
        }

        pos3 = e.clientX;
        pos4 = e.clientY;
        
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        isDragging = true;
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }

    function closeDragElement(e) {
        document.onmouseup = null;
        document.onmousemove = null;

        const iframe = element.querySelector('iframe');
        if (iframe) {
            iframe.style.pointerEvents = 'auto';
        }

        if (!isDragging && !isWindow) {
            // İkon tıklaması
            if (element.id === 'icon-countdown') {
                openWindow(countdownWindow, 'tab-countdown', '⏱️ Sayaç');
            } else if (element.id === 'icon-player') {
                openWindow(playerWindow, 'tab-player', '🎵 Müzik');
            } else if (element.id === 'messageButton') {
                openWindow(messageModal, 'tab-message', '✉️ Mesaj');
            } else if (element.id === 'icon-playlist') {
                openWindow(playlistWindow, 'tab-playlist', '🎶 Liste');
            } else if (element.id === 'icon-drive') {
                window.open("https://drive.google.com/drive/folders/1aL5wiAxNoA5d7C9YsrCVFR8ztE0piz6a", "_blank");
            } else if (element.id === 'icon-pomodoro') {
                openWindow(pomodoroWindow, 'tab-pomodoro', '🍅 Pomodoro');
            } else if (element.id === 'icon-secret-pin') {
                openWindow(secretPinWindow, 'tab-secret-pin', 'Kilitli');
            } else if (element.id === 'icon-weather') {
                openWindow(weatherWindow, 'tab-weather', '🌡️ Dr. Weather');
            } else if (element.id === 'icon-settings') {
                openWindow(settingsWindow, 'tab-settings', '⚙️ Ayarlar');
            }
        }
    }
}

// --- PIXEL KEDİ MANTIĞI (SABİT GIF) ---
function initializeCat() {
    // CSS'te 'mewo-omori.gif' ayarlandı
}

// --- TEMA YÖNETİMİ FONKSİYONLARI ---
function applyTheme(themeName) {
    const theme = THEMES[themeName];
    if (theme) {
        // Root elementindeki CSS değişkenlerini güncelle
        for (const [key, value] of Object.entries(theme)) {
            root.style.setProperty(key, value);
        }
        currentTheme = themeName;
        localStorage.setItem('currentTheme', themeName);
        
        // Radyo butonunu da güncelle (uygula butonuna basılmadığında resetThemeBtn için gerekli)
        const currentRadio = document.querySelector(`input[name="theme"][value="${currentTheme}"]`);
        if(currentRadio) currentRadio.checked = true;
    }
}

function loadInitialTheme() {
    // Sayfa yüklendiğinde son kullanılan temayı yükler
    applyTheme(currentTheme); 
}

// --- ŞARKI LİSTESİ PENCERESİ MANTIĞİ ---
function getPlaylistByName(name) {
    return name === 'enerjik' ? enerjikListe : anaListe;
}

function populatePlaylist(listName) {
    const list = getPlaylistByName(listName);
    songListContent.innerHTML = ''; 
    const currentListName = currentPlaylist === anaListe ? 'anaListe' : 'enerjik';

    list.forEach((song, index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `<span>${song.title}</span> <span>${song.artist}</span>`;
        listItem.dataset.index = index;
        listItem.dataset.list = listName;
        
        if (currentListName === listName && currentSongIndex === index && musicStarted) {
            listItem.classList.add('playing');
        }
        
        listItem.addEventListener('click', (e) => {
            const listNameClicked = e.currentTarget.dataset.list;
            const newIndex = parseInt(e.currentTarget.dataset.index);

            openWindow(playerWindow, 'tab-player', '🎵 Müzik');
            bringToFront(playerWindow); 
            switchPlaylist(listNameClicked);
            playSong(newIndex);
            populatePlaylist(listNameClicked);
        });
        
        songListContent.appendChild(listItem);
    });
}

function switchPlaylist(listName) {
    currentPlaylist = getPlaylistByName(listName);
    
    playlistButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.playlist === listName);
    });
    playlistViewTabs.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.list === listName);
    });
}

// --- MÜZİK/MODAL/SEKME FONKSİYONLARI ---
function updatePlayPauseIcon(isPlaying) {
    const icon = playPauseButton.querySelector('i');
    if (isPlaying) {
        icon.classList.remove(playIcon);
        icon.classList.add(pauseIcon);
    } else {
        icon.classList.remove(pauseIcon);
        icon.classList.add(playIcon);
    }
}
function forcePlay() {
    if (!audio.src || audio.src === window.location.href) { 
        loadSong(currentSongIndex); 
    }
    
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.then(_ => {
            updatePlayPauseIcon(true);
            musicStarted = true;
        }).catch(err => {
            console.error("Oynatma hatası:", err);
            updatePlayPauseIcon(false);
            musicStarted = false;
        });
    }
}
function loadSong(songIndex) { 
    if (songIndex >= currentPlaylist.length || songIndex < 0) {
        currentSongIndex = 0;
    }
    const song = currentPlaylist[currentSongIndex]; 
    if (!song) { return; }
    audio.src = song.src; 
    albumArt.src = song.cover; 
    songTitle.textContent = song.title; 
    songArtist.textContent = song.artist; 
    
    if (!playlistWindow.classList.contains('hidden')) {
        populatePlaylist(currentPlaylist === anaListe ? 'anaListe' : 'enerjik');
    }
}
function playSong(songIndex) {
    currentSongIndex = songIndex;
    loadSong(currentSongIndex);
    forcePlay();
}
function togglePlayPause() { 
    if (audio.paused) { 
        forcePlay();
    } else { 
        audio.pause(); 
        updatePlayPauseIcon(false);
    } 
}

function nextSong() { 
    const newIndex = (currentSongIndex + 1) % currentPlaylist.length;
    playSong(newIndex);
}
function prevSong() { 
    const newIndex = (currentSongIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    playSong(newIndex);
}

function updateVolume() { audio.volume = volumeSlider.value / 100; }

function openMusicTab() { 
    musicViewContent.classList.remove('hidden'); 
    notesViewContent.classList.add('hidden'); 
    tabMusic.classList.add('active'); 
    tabNotes.classList.remove('active'); 
}

function openNotesTab() { 
    musicViewContent.classList.add('hidden');
    notesViewContent.classList.remove('hidden');
    tabMusic.classList.remove('active');
    tabNotes.classList.add('active');
    notesTextArea.value = localStorage.getItem('doktorunNotlari') || ''; 
}

function saveNotes() { 
    localStorage.setItem('doktorunNotlari', notesTextArea.value); 
    saveStatus.classList.remove('hidden'); 
    setTimeout(() => { saveStatus.classList.add('hidden'); }, 2000); 
}

// --- BAŞLAT MENÜSÜ MANTIĞI ---
function toggleStartMenu() {
    startMenu.classList.toggle('hidden');
    startBtn.classList.toggle('active'); 
}
function closeStartMenu() {
    startMenu.classList.add('hidden');
    startBtn.classList.remove('active');
}

// --- POMODORO MANTIĞI ---
function updateTimerDisplay() {
    const minutes = Math.floor(pomodoroTime / 60);
    const seconds = pomodoroTime % 60;
    pomodoroTimerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
function startPomodoro() {
    if (isPomodoroRunning) return; 
    
    let inputMinutes = parseInt(pomodoroMinutesInput.value);
    if (isNaN(inputMinutes) || inputMinutes < 1) {
        inputMinutes = 25; 
        pomodoroMinutesInput.value = "25";
    }
    if (pomodoroTime === (parseInt(pomodoroMinutesInput.value) * 60) || pomodoroTime <= 0) {
        pomodoroTime = inputMinutes * 60;
    }
    
    isPomodoroRunning = true;
    pomodoroCompleted = true; 
    
    pomodoroStartBtn.disabled = true;
    pomodoroPauseBtn.disabled = false;
    pomodoroResetBtn.disabled = false;
    pomodoroMinutesInput.disabled = true; 
    
    updateTimerDisplay(); 

    pomodoroInterval = setInterval(() => {
        pomodoroTime--;
        updateTimerDisplay();
        
        if (pomodoroTime <= 0) {
            clearInterval(pomodoroInterval);
            isPomodoroRunning = false;
            if (pomodoroCompleted) {
                earnTree(); 
            }
            resetPomodoro(false); 
        }
    }, 1000);
}
function pausePomodoro() {
    clearInterval(pomodoroInterval);
    isPomodoroRunning = false;
    pomodoroPauseBtn.textContent = "Devam Et";
}
function resumePomodoro() {
    isPomodoroRunning = true;
    pomodoroPauseBtn.textContent = "Duraklat";
    pomodoroInterval = setInterval(() => {
        pomodoroTime--;
        updateTimerDisplay();
        if (pomodoroTime <= 0) {
            clearInterval(pomodoroInterval);
            isPomodoroRunning = false;
            if (pomodoroCompleted) {
                earnTree();
            }
            resetPomodoro(false);
        }
    }, 1000);
}
function resetPomodoro(userInitiated = true) {
    clearInterval(pomodoroInterval);
    isPomodoroRunning = false;
    
    let inputMinutes = parseInt(pomodoroMinutesInput.value);
    if (isNaN(inputMinutes) || inputMinutes < 1) {
        inputMinutes = 25;
        pomodoroMinutesInput.value = "25";
    }
    pomodoroTime = inputMinutes * 60;
    updateTimerDisplay();
    
    pomodoroStartBtn.disabled = false;
    pomodoroPauseBtn.disabled = true;
    pomodoroPauseBtn.textContent = "Duraklat";
    pomodoroResetBtn.disabled = true;
    pomodoroMinutesInput.disabled = false; 
    
    if (userInitiated) {
        pomodoroCompleted = false; 
    }
}
function earnTree() {
    treeCount++;
    localStorage.setItem('treeCount', treeCount);
    updateTreeCountDisplay();
    
    const firstTree = localStorage.getItem('firstTreeEarned');
    if (!firstTree) {
        localStorage.setItem('firstTreeEarned', 'true');
        openWindow(secretWindow, 'tab-secret', '...Sinyal Alındı...');
    }
}
function updateTreeCountDisplay() {
    treeCountDisplay.textContent = `🌳 ${treeCount}`;
}

// --- GİZLİ PİN MANTIĞI ---
function checkPin() {
    if (pinInput.value === SECRET_PIN) {
        pinEntryScreen.classList.add('hidden');
        pinSuccessScreen.classList.remove('hidden');
        pinError.textContent = "";
    } else {
        pinError.textContent = "PIN YANLIŞ!";
        pinInput.value = "";
    }
}
function resetPinWindow() {
    pinEntryScreen.classList.remove('hidden');
    pinSuccessScreen.classList.add('hidden');
    pinInput.value = "";
    pinError.textContent = "";
}

// --- HAVA DURUMU MANTIĞI (API TABANLI) ---
async function updateWeather() {
    weatherDescription.textContent = "Veri Yükleniyor...";
    weatherDisplayIcon.textContent = "⏳";
    weatherTemp.textContent = "--°C";
    weatherHumidity.textContent = "--%";
    weatherWind.textContent = "-- m/s";

    if (API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY' || API_KEY.length < 32) {
        weatherDescription.textContent = "HATA: Lütfen API anahtarınızı girin veya kontrol edin.";
        weatherDisplayIcon.textContent = "❌";
        return;
    }

    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`API hatası! Durum: ${response.status}. Mesaj: ${errorData.message}`);
        }

        const data = await response.json();
        
        const tempC = Math.round(data.main.temp);
        const description = data.weather[0].description.toUpperCase();
        const iconCode = data.weather[0].icon;
        
        weatherTemp.textContent = `${tempC}°C`;
        weatherDescription.textContent = description;
        weatherHumidity.textContent = `${data.main.humidity}%`;
        weatherWind.textContent = `${Math.round(data.wind.speed)} m/s`;
        
        const weatherIcon = getWeatherIcon(iconCode);
        weatherDisplayIcon.textContent = weatherIcon;

    } catch (error) {
        console.error("Hava durumu verisi çekilirken hata oluştu:", error);
        weatherDescription.textContent = "Veri çekilemedi. Bağlantı veya API anahtarını kontrol edin.";
        weatherDisplayIcon.textContent = "❌";
        weatherTemp.textContent = "HATA";
    } finally {
        const now = new Date();
        const timeString = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        weatherLastUpdate.textContent = timeString;
    }
}

// İkon Kodu Eşleştirme Fonksiyonu (Basitleştirilmiş)
function getWeatherIcon(iconCode) {
    if (iconCode.startsWith('01')) return '☀️'; 
    if (iconCode.startsWith('02')) return '🌤️'; 
    if (iconCode.startsWith('03') || iconCode.startsWith('04')) return '☁️'; 
    if (iconCode.startsWith('09') || iconCode.startsWith('10')) return '🌧️'; 
    if (iconCode.startsWith('11')) return '⛈️'; 
    if (iconCode.startsWith('13')) return '❄️'; 
    if (iconCode.startsWith('50')) return '🌫️'; 
    return '❓';
}


// --- ANA BAŞLATMA FONKSİYONU ---
function startTheShow() {
    video.play().catch(e => console.error("Video hatası:", e));
    audio.volume = 0.5; 
    
    treeCount = parseInt(localStorage.getItem('treeCount') || '0');
    updateTreeCountDisplay();
    
    // Tema Yükleme
    loadInitialTheme();

    // Pencereleri sürüklenebilir yap
    makeDraggable(playerWindow, playerWindow.querySelector('.window-header'), true);
    makeDraggable(countdownWindow, countdownWindow.querySelector('.window-header'), true);
    makeDraggable(messageModal.querySelector('.modal-content'), messageModal.querySelector('h2'), true); 
    makeDraggable(playlistWindow, playlistWindow.querySelector('.window-header'), true); 
    makeDraggable(birtcastWindow, birtcastWindow.querySelector('.window-header'), true);
    makeDraggable(pomodoroWindow, pomodoroWindow.querySelector('.window-header'), true); 
    makeDraggable(secretWindow, secretWindow.querySelector('.window-header'), true); 
    makeDraggable(secretPinWindow, secretPinWindow.querySelector('.window-header'), true);
    makeDraggable(weatherWindow, weatherWindow.querySelector('.window-header'), true);
    makeDraggable(settingsWindow, settingsWindow.querySelector('.window-header'), true); 

    // İkonları sürüklenebilir yap
    makeDraggable(iconCountdown, iconCountdown, false);
    makeDraggable(iconPlayer, iconPlayer, false);
    makeDraggable(messageButton, messageButton, false);
    makeDraggable(iconPlaylist, iconPlaylist, false);
    makeDraggable(iconDrive, iconDrive, false);
    makeDraggable(iconPomodoro, iconPomodoro, false); 
    makeDraggable(iconSecretPin, iconSecretPin, false);
    makeDraggable(iconWeather, iconWeather, false);
    makeDraggable(iconSettings, iconSettings, false); 

    initializeCat(); 
}

// --- GERİ SAYIM SAYACI ---
const graduationDate = new Date(2029, 5, 30, 9, 0, 0).getTime(); 
const countdownFunction = setInterval(function() {
    const now = new Date().getTime();
    const distance = graduationDate - now;

    if (distance < 0) {
        clearInterval(countdownFunction);
        if(countdownEl) {
            countdownEl.innerHTML = "<h2 style='color: var(--color-header-start); font-size: 1.8em;'>Afferin lan, doktor oldun!</h2>"; 
        }
        if(document.getElementById('countdown-title')) {
             document.getElementById('countdown-title').style.display = 'none'; 
        }
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    function formatTime(time) { return time < 10 ? `0${time}` : time; }

    if (daysEl) daysEl.innerText = formatTime(days);
    if (hoursEl) hoursEl.innerText = formatTime(hours);
    if (minutesEl) minutesEl.innerText = formatTime(minutes);
    if (secondsEl) secondsEl.innerText = formatTime(seconds);
}, 1000);

// --- SAAT GÜNCELLEME FONKSİYONU ---
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();

    if (taskbarTime) { taskbarTime.textContent = `${hours}:${minutes}`; }
    if (taskbarDate) { taskbarDate.textContent = `${day}.${month}.${year}`; }
}

// --- OLAY DİNLEYİCİLERİ ---
window.addEventListener('DOMContentLoaded', () => {
    startTheShow();
    updateClock(); 
    setInterval(updateClock, 1000); 
    
    // 2. Başlat Menüsü Olayları
    startBtn.addEventListener('click', (e) => {      
        e.stopPropagation(); 
        toggleStartMenu();
    });
    startMenuBirtcastBtn.addEventListener('click', () => {
        openWindow(birtcastWindow, 'tab-birtcast', 'BırtCast'); 
        closeStartMenu();
    });
    document.addEventListener('click', (e) => {
        if (!startMenu.classList.contains('hidden') && !startMenu.contains(e.target) && e.target !== startBtn && !startBtn.contains(e.target)) {
            closeStartMenu();
        }
    });

    // 3. Pencere Kontrolleri (Kapat/Küçült)
    closePlayerBtn.addEventListener('click', () => closeWindow(playerWindow, 'tab-player'));
    minPlayerBtn.addEventListener('click', () => minimizeWindow(playerWindow));

    closeCountdownBtn.addEventListener('click', () => closeWindow(countdownWindow, 'tab-countdown'));
    minCountdownBtn.addEventListener('click', () => minimizeWindow(countdownWindow));

    closeModalButton.addEventListener('click', () => closeWindow(messageModal, 'tab-message'));

    closePlaylistBtn.addEventListener('click', () => closeWindow(playlistWindow, 'tab-playlist')); 
    minPlaylistBtn.addEventListener('click', () => minimizeWindow(playlistWindow)); 

    closeBirtcastBtn.addEventListener('click', () => closeWindow(birtcastWindow, 'tab-birtcast')); 
    minBirtcastBtn.addEventListener('click', () => minimizeWindow(birtcastWindow)); 

    closePomodoroBtn.addEventListener('click', () => closeWindow(pomodoroWindow, 'tab-pomodoro'));
    minPomodoroBtn.addEventListener('click', () => minimizeWindow(pomodoroWindow));
    
    closeSecretBtn.addEventListener('click', () => closeWindow(secretWindow, 'tab-secret'));
    
    closeSecretPinBtn.addEventListener('click', () => closeWindow(secretPinWindow, 'tab-secret-pin'));
    minSecretPinBtn.addEventListener('click', () => minimizeWindow(secretPinWindow));

    closeWeatherBtn.addEventListener('click', () => closeWindow(weatherWindow, 'tab-weather'));
    minWeatherBtn.addEventListener('click', () => minimizeWindow(weatherWindow));
    refreshWeatherBtn.addEventListener('click', updateWeather);
    
    // YENİ AYAR KONTROLLERİ
    closeSettingsBtn.addEventListener('click', () => closeWindow(settingsWindow, 'tab-settings'));
    minSettingsBtn.addEventListener('click', () => minimizeWindow(settingsWindow));
    applyThemeBtn.addEventListener('click', () => {
        const selectedTheme = themeSelector.querySelector('input[name="theme"]:checked').value;
        applyTheme(selectedTheme);
    });
    resetThemeBtn.addEventListener('click', () => {
        applyTheme('classic');
    });

    // 4. Pencerelere Tıklayınca Öne Getirme
    playerWindow.addEventListener('mousedown', () => bringToFront(playerWindow));
    countdownWindow.addEventListener('mousedown', () => bringToFront(countdownWindow));
    messageModal.addEventListener('mousedown', () => bringToFront(messageModal));
    playlistWindow.addEventListener('mousedown', () => bringToFront(playlistWindow));
    birtcastWindow.addEventListener('mousedown', () => bringToFront(birtcastWindow));
    pomodoroWindow.addEventListener('mousedown', () => bringToFront(pomodoroWindow));
    secretWindow.addEventListener('mousedown', () => bringToFront(secretWindow));
    secretPinWindow.addEventListener('mousedown', () => bringToFront(secretPinWindow));
    weatherWindow.addEventListener('mousedown', () => bringToFront(weatherWindow));
    settingsWindow.addEventListener('mousedown', () => bringToFront(settingsWindow));

    // 5. Müzik Kontrolleri
    playPauseButton.addEventListener('click', togglePlayPause);
    nextButton.addEventListener('click', nextSong);
    prevButton.addEventListener('click', prevSong);
    audio.addEventListener('ended', nextSong); 
    volumeSlider.addEventListener('input', updateVolume); 

    // 6. Player İçi Playlist Değiştirme
    playlistButtons.forEach(button => {
        button.addEventListener('click', () => {
            const listName = button.dataset.playlist;
            switchPlaylist(listName);
            playSong(0);
        });
    });

    // 7. Şarkı Listesi Penceresi Sekmeleri
    playlistViewTabs.forEach(button => {
        button.addEventListener('click', (e) => {
            const listName = e.currentTarget.dataset.list;
            playlistViewTabs.forEach(btn => btn.classList.remove('active'));
            e.currentTarget.classList.add('active');
            populatePlaylist(listName);
        });
    });

    // 8. Modal Kontrolleri
    messageModal.addEventListener('click', (event) => { 
        if (event.target === messageModal) { 
            closeWindow(messageModal, 'tab-message');
        } 
    });

    // 9. Sekme ve Not Defteri
    tabMusic.addEventListener('click', openMusicTab);
    tabNotes.addEventListener('click', openNotesTab);
    saveNotesButton.addEventListener('click', saveNotes);

    // 10. Pomodoro Butonları
    pomodoroStartBtn.addEventListener('click', startPomodoro);
    pomodoroPauseBtn.addEventListener('click', () => {
        if (isPomodoroRunning) {
            pausePomodoro();
        } else {
            resumePomodoro();
        }
    });
    pomodoroResetBtn.addEventListener('click', () => resetPomodoro(true));
    pomodoroMinutesInput.addEventListener('change', () => resetPomodoro(true));

    // 11. Gizli Pin Girişi
    pinSubmitBtn.addEventListener('click', checkPin);
    pinInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            checkPin();
        }
    });
});