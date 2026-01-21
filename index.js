const express = require('express')
const app = express();
const port = 3000;
const customers = [
    { id: 1, name: 'John Doe', age: 30, gender: 'Male'},
    { id: 2, name: 'Jane Smith', age: 25, gender: 'Female' },
    { id: 3, name: 'Alice Johnson', age: 28, gender: 'Female' },
    { id: 4, name: 'Bob Brown', age: 35, gender: 'Male'},
    { id: 5, name: 'Charlie Davis' , age: 32, gender: 'Male'},
    { id: 6, name: 'Diana Evans', age: 29, gender: 'Female'}
    
]
const playlist = [
{ id: 1, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693489807/05-NF-HAPPY-_HiphopKit.com_yx438c.mp3", artist_name: "NF", song_title: "Happy", song_image_url: "https://upload.wikimedia.org/wikipedia/en/8/84/NF_-_Hope.png?20230411161701" },

{ id: 2, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693552621/Faouzia_ft_John_Legend_-_Minefield_eelqo7.mp3", artist_name: "Faouzia ft John Legend", song_title: "Minefield", song_image_url: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f2/MinefieldsCoverArt.png/220px-MinefieldsCoverArt.png" },

{ id: 3, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693553879/Ed_Sheeran_-_A_Beautiful_Game_NetNaija.com_za2jkf.mp3", artist_name: "Ed Sheeran", song_title: "A Beautiful Game", song_image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPEA1cHROraREDoZB8gD2BQtE6AHEnvSDlLsj1MCh4zyM-9v5_pgATEI5qLg&s" },

{ id: 4, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693554564/Jahmiel-U-Me-Luv-_TrendyBeatz.com_zo1ii8.mp3", artist_name: "Jahmiel", song_title: "U Me Luv", song_image_url: "https://www.jamsbase.com/wp-content/uploads/2021/02/Jahmiel-%E2%80%93-U-Me-Luv.jpg" },

{ id: 5, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693555052/Jason-Derulo-Whatcha-Say-_BazeMack.com_mbcger.mp3", artist_name: "Jason Derulo", song_title: "Whatcha Say", song_image_url: "https://upload.wikimedia.org/wikipedia/en/thumb/9/9f/WhatchaSay.jpg/220px-WhatchaSay.jpg" },

{ id: 6, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693606162/02-Post-Malone-Something-Real-_HiphopMood.com_bcavut.mp3", artist_name: "Post Malone", song_title: "Something Real", song_image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIFKlnz5W8M8KrPkPVM4MbvLg8Bgvi9xHtXi57bMNMBa5Y4vda58UCpe4dSA&s" },

{ id: 7, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693607330/05-Post-Malone-Mourning-_HiphopMood.com_a2exbi.mp3", artist_name: "Post Malone", song_title: "Mourning", song_image_url: "https://static.stereogum.com/uploads/2023/05/image001-2-1684451486.jpg" },

{ id: 8, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693608355/Nektunez_Ft_Jeremih_Young_Jonn_-_Anti_Social_a4hwul.mp3", artist_name: "Nektunez, Jeremih, Young John", song_title: "Anti Social", song_image_url: "https://i0.wp.com/www.val9ja.com/wp-content/uploads/2023/08/Nektunez-Anti-Social-ft-Jeremih-Young-Jonn.webp?fit=544%2C544&ssl=1" },

{ id: 9, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693689941/Post-Malone-Otherside_gc3uzq.mp3", artist_name: "Post Malone", song_title: "Otherside", song_image_url: "https://f4.bcbits.com/img/a4011548505_10.jpg" },

{ id: 10, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693690338/Sean-Paul-Ft-Keri-Hilson-Hold-My-Hand-_TunezJam.com_ycywin.mp3", artist_name: "Sean Paul ft Keri Hilson", song_title: "Hold My Hand", song_image_url: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f0/Sean-paul-hold-my-hand.jpg/220px-Sean-paul-hold-my-hand.jpg" },

{ id: 11, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693690825/The_Kid_LAROI_Justin_Bieber_-_Stay_a2qtiu.mp3", artist_name: "The Kid Laroi & Justin Bieber", song_title: "Stay", song_image_url: "https://upload.wikimedia.org/wikipedia/en/0/0c/The_Kid_Laroi_and_Justin_Bieber_-_Stay.png?20210709041859" },

{ id: 12, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693728397/Luis_Fonsi_ft._Daddy_Yankee_Despacito_pasito_-_suavecito_oljh8k.mp3", artist_name: "Luis Fonsi & Daddy Yankee", song_title: "Despacito", song_image_url: "https://trendybeatz.com/images/Luis-Fonsi-Ft-Daddy-Yankee-Despacito-Art.jpg" },

{ id: 13, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693691248/KIT_-_NO_MERCY_fswh2r.mp3", artist_name: "KIT", song_title: "No Mercy", song_image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkjo9PNz99CoNBxlFS9xb6wFkckj7CXoHaMEp8YASNNNdKpJFBjzgcn2H9uA&s" },

{ id: 14, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693729578/Imagine-Dragons-Boomerang_ddaenh.mp3", artist_name: "Imagine Dragons", song_title: "Boomerang", song_image_url: "https://upload.wikimedia.org/wikipedia/en/thumb/9/95/Origins_cover.png/220px-Origins_cover.png" },

{ id: 15, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693730488/James-Arthur-From-the-Grave-Music-Series-Game-of-Thrones-_yt7jbg.mp3", artist_name: "James Arthur", song_title: "From The Grave", song_image_url: "https://th.bing.com/th/id/OIP.ij9RmeMgrJwipqn0LPh84gHaEK?w=324&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7" },

{ id: 16, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693730874/Maroon_5_-_One_More_Night_tg2ban.mp3", artist_name: "Maroon 5", song_title: "One More Night", song_image_url: "https://th.bing.com/th/id/OIP.RHQ2dWSr69tr_QfY6vtAtwHaHa?w=156&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7" },

{ id: 17, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693743901/Marshmello-ft-Khalid-Silence_tmuhxx.mp3", artist_name: "Marshmello ft Khalid", song_title: "Silence", song_image_url: "https://1.bp.blogspot.com/-5mdVxXUpXyg/WZRKBuP0KMI/AAAAAAAAlAk/sovQNUoK8f8hEpSuA02xDY0YGB7T8gQ-QCLcBGAs/s1600/Marshmello-Silence.jpg" },

{ id: 18, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693744122/Halsey_-_Graveyard_dzwgqg.mp3", artist_name: "Halsey", song_title: "Graveyard", song_image_url: "https://upload.wikimedia.org/wikipedia/en/8/88/Halsey_-_Graveyard.png" },

{ id: 19, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693744298/Imagine-Dragons-Bad-Liar_i8n1ge.mp3", artist_name: "Imagine Dragons", song_title: "Bad Liar", song_image_url: "https://upload.wikimedia.org/wikipedia/en/6/66/Imagine_Dragons_Bad_Liar.jpg" },

{ id: 20, song_url: "https://res.cloudinary.com/dakiyibak/video/upload/v1693745048/Loren_Allred-Never_Enough-hitvk.com_vat1am.mp3", artist_name: "Loren Allred", song_title: "Never Enough", song_image_url: "https://th.bing.com/th/id/OIP.whuEU1LBuG-HRhUGcQ36kwHaEP?w=270&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7" }
];
app.get('/customers', (req, res) => {
    res.send(customers)
});
app.get('/practice', (req, res) => {
    res.send('Hello Webpage')
    // res.json({message: 'Hello Webpage' , status: 'success', code: 200})
});
app.get('/playlist', (req, res) => {
    res.send(playlist)
})

app.listen(port, () => {
    console.log('this is working perfectly');
})

