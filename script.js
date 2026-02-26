const channels=[{name:'TechVerse',avatar:'T',color:'#ff0000',subs:'2.4M'},{name:'CodeCraft',avatar:'C',color:'#3b82f6',subs:'890K'},{name:'DesignFlow',avatar:'D',color:'#ec4899',subs:'1.2M'},{name:'GameZone',avatar:'G',color:'#10b981',subs:'5.1M'},{name:'LearnHub',avatar:'L',color:'#f59e0b',subs:'3.8M'},{name:'MusicMix',avatar:'M',color:'#8b5cf6',subs:'7.2M'}];
const videos=[
{id:1,title:'Building a Full-Stack App with Modern Tools in 2025',channel:0,views:'1.2M',date:'2 weeks ago',duration:'24:35',category:'tech',likes:45200,desc:'Learn how to build a complete full-stack application using the latest tools and technologies. We cover frontend, backend, database, and deployment.',comments:[{user:'Alex',text:'Amazing tutorial! Exactly what I needed.'},{user:'Sarah',text:'Can you do a follow-up on authentication?'}]},
{id:2,title:'The Future of AI: What GPT-5 Means for Developers',channel:0,views:'890K',date:'1 week ago',duration:'18:22',category:'tech',likes:32100,desc:'Exploring the implications of next-gen AI models for software development.',comments:[{user:'Mike',text:'Mind-blowing predictions!'}]},
{id:3,title:'Advanced CSS Tricks You Must Know',channel:2,views:'560K',date:'3 days ago',duration:'15:48',category:'tech',likes:28900,desc:'Master these advanced CSS techniques to level up your web design skills.',comments:[]},
{id:4,title:'Open World RPG Gameplay - First Look',channel:3,views:'2.1M',date:'5 days ago',duration:'32:10',category:'gaming',likes:89200,desc:'Exclusive first look at the most anticipated RPG of 2025.',comments:[{user:'GamerPro',text:'Day one purchase for sure!'}]},
{id:5,title:'Lofi Hip Hop Radio - Study & Chill Beats',channel:5,views:'15M',date:'1 month ago',duration:'3:45:00',category:'music',likes:420000,desc:'Relaxing beats for studying, working, or chilling.',comments:[{user:'StudyBuddy',text:'This is my daily companion'}]},
{id:6,title:'Learn Python in 60 Minutes - Complete Beginner Guide',channel:4,views:'3.4M',date:'2 months ago',duration:'58:20',category:'education',likes:156000,desc:'Complete Python tutorial for absolute beginners.',comments:[{user:'NewCoder',text:'Finally understand Python!'}]},
{id:7,title:'React 19 - Everything New and Exciting',channel:1,views:'670K',date:'4 days ago',duration:'28:15',category:'tech',likes:31500,desc:'Deep dive into React 19 features and improvements.',comments:[]},
{id:8,title:'UI/UX Design Masterclass - From Zero to Hero',channel:2,views:'1.8M',date:'3 weeks ago',duration:'45:30',category:'education',likes:87600,desc:'Complete UI/UX design course covering principles, tools, and workflows.',comments:[{user:'Designer',text:'Best design course on the platform!'}]},
{id:9,title:'Minecraft Survival Series - Episode 1',channel:3,views:'4.5M',date:'1 week ago',duration:'22:45',category:'gaming',likes:210000,desc:'Starting a new survival series in the latest Minecraft update.',comments:[]},
{id:10,title:'Electronic Music Production Tutorial',channel:5,views:'980K',date:'2 weeks ago',duration:'35:12',category:'music',likes:45800,desc:'Learn to produce electronic music from scratch.',comments:[]},
{id:11,title:'Breaking News: Tech Industry Update 2025',channel:0,views:'2.8M',date:'1 day ago',duration:'12:30',category:'news',likes:120000,desc:'Latest developments in the technology industry.',comments:[]},
{id:12,title:'Data Structures Explained Simply',channel:4,views:'890K',date:'1 month ago',duration:'42:18',category:'education',likes:67200,desc:'Understanding data structures with visual examples.',comments:[]},
];

const palettes=[['#7c3aed','#ec4899','#f59e0b'],['#06b6d4','#3b82f6','#6366f1'],['#10b981','#22c55e','#84cc16'],['#f43f5e','#fb923c','#fbbf24'],['#8b5cf6','#a855f7','#d946ef'],['#0ea5e9','#38bdf8','#7dd3fc']];

function generateThumbnail(canvas,seed){
    canvas.width=480;canvas.height=270;
    const ctx=canvas.getContext('2d');
    const pal=palettes[seed%palettes.length];
    const grad=ctx.createLinearGradient(0,0,480,270);
    grad.addColorStop(0,pal[0]+'90');grad.addColorStop(1,pal[1]+'90');
    ctx.fillStyle=grad;ctx.fillRect(0,0,480,270);
    for(let i=0;i<5;i++){ctx.fillStyle=pal[i%pal.length]+'40';ctx.beginPath();ctx.arc(Math.random()*480,Math.random()*270,30+Math.random()*80,0,Math.PI*2);ctx.fill()}
    ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(240,135,30,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(230,115);ctx.lineTo(260,135);ctx.lineTo(230,155);ctx.fill();
}

function renderFeatured(){
    const featured=videos.slice(0,3);
    document.getElementById('featured').innerHTML=`
        <div class="featured-card" onclick="openPlayer(${featured[0].id})"><canvas class="ft-canvas" data-seed="${featured[0].id}"></canvas><div class="featured-overlay"><div class="featured-title">${featured[0].title}</div><div class="featured-meta">${channels[featured[0].channel].name} · ${featured[0].views} views</div></div></div>
        <div class="featured-side">${featured.slice(1).map(v=>`<div class="featured-card" onclick="openPlayer(${v.id})"><canvas class="ft-canvas" data-seed="${v.id}"></canvas><div class="featured-overlay"><div class="featured-title">${v.title}</div><div class="featured-meta">${channels[v.channel].name} · ${v.views} views</div></div></div>`).join('')}</div>`;
    document.querySelectorAll('.ft-canvas').forEach(c=>generateThumbnail(c,parseInt(c.dataset.seed)));
}

function renderVideos(list=videos){
    document.getElementById('videoGrid').innerHTML=list.map(v=>{
        const ch=channels[v.channel];
        return`<div class="video-card" onclick="openPlayer(${v.id})"><div class="video-thumbnail"><canvas data-seed="${v.id}"></canvas><span class="video-duration">${v.duration}</span></div><div class="video-info"><div class="video-channel-avatar" style="background:${ch.color}">${ch.avatar}</div><div class="video-details"><div class="video-title">${v.title}</div><div class="video-channel">${ch.name}</div><div class="video-stats">${v.views} views · ${v.date}</div></div></div></div>`;
    }).join('');
    document.querySelectorAll('.video-thumbnail canvas').forEach(c=>generateThumbnail(c,parseInt(c.dataset.seed)));
}

let currentVideo=null;let isPlaying=false;let progress=0;let progressInterval=null;
function openPlayer(id){
    const v=videos.find(x=>x.id===id);if(!v)return;
    currentVideo=v;const ch=channels[v.channel];
    document.getElementById('playerOverlay').classList.add('active');
    const pc=document.getElementById('playerCanvas');
    pc.innerHTML='';const canvas=document.createElement('canvas');pc.appendChild(canvas);generateThumbnail(canvas,id);
    document.getElementById('playerTitle').textContent=v.title;
    document.getElementById('playerViews').textContent=v.views+' views';
    document.getElementById('playerDate').textContent=v.date;
    document.getElementById('likeCount').textContent=v.likes.toLocaleString();
    document.getElementById('channelAvatar').style.background=ch.color;document.getElementById('channelAvatar').textContent=ch.avatar;
    document.getElementById('channelName').textContent=ch.name;document.getElementById('channelSubs').textContent=ch.subs+' subscribers';
    document.getElementById('playerDesc').textContent=v.desc;
    document.getElementById('commentCount').textContent=v.comments.length;
    document.getElementById('commentsList').innerHTML=v.comments.map(c=>`<div class="comment"><div class="comment-avatar" style="background:#${Math.floor(Math.random()*16777215).toString(16)}">${c.user[0]}</div><div class="comment-body"><div class="comment-user">${c.user}</div><div class="comment-text">${c.text}</div></div></div>`).join('');
    progress=0;isPlaying=true;startProgress();
}

function closePlayer(){document.getElementById('playerOverlay').classList.remove('active');stopProgress();isPlaying=false}
function togglePlay(){isPlaying=!isPlaying;isPlaying?startProgress():stopProgress()}
function startProgress(){stopProgress();progressInterval=setInterval(()=>{progress+=0.5;if(progress>100)progress=0;document.getElementById('progressFill').style.width=progress+'%';const totalSec=225;const cur=Math.floor(totalSec*progress/100);document.getElementById('timeDisplay').textContent=`${Math.floor(cur/60)}:${(cur%60).toString().padStart(2,'0')} / 3:45`},500)}
function stopProgress(){clearInterval(progressInterval)}
function seek(e){const rect=e.target.getBoundingClientRect();progress=((e.clientX-rect.left)/rect.width)*100;document.getElementById('progressFill').style.width=progress+'%'}
function likeVideo(){if(currentVideo){currentVideo.likes++;document.getElementById('likeCount').textContent=currentVideo.likes.toLocaleString();showToast('Liked! 👍')}}
function saveVideo(){showToast('Saved to Watch Later 📥')}
function addComment(){const input=document.getElementById('commentInput');const text=input.value.trim();if(!text||!currentVideo)return;currentVideo.comments.push({user:'You',text});const list=document.getElementById('commentsList');const div=document.createElement('div');div.className='comment';div.innerHTML=`<div class="comment-avatar" style="background:#7c3aed">Y</div><div class="comment-body"><div class="comment-user">You</div><div class="comment-text">${text}</div></div>`;list.insertBefore(div,list.firstChild);input.value='';document.getElementById('commentCount').textContent=currentVideo.comments.length}
function searchVideos(){const q=document.getElementById('searchInput').value.toLowerCase();renderVideos(videos.filter(v=>v.title.toLowerCase().includes(q)||channels[v.channel].name.toLowerCase().includes(q)))}
function setCategory(cat,el){document.querySelectorAll('.sb-item').forEach(s=>s.classList.remove('active'));if(el)el.classList.add('active');renderVideos(cat==='all'?videos:videos.filter(v=>v.category===cat));document.querySelector('.section-title').textContent=cat==='all'?'Recommended for You':cat.charAt(0).toUpperCase()+cat.slice(1)}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('collapsed')}
function showUpload(){showToast('Upload feature coming soon! ⬆')}
function showToast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('active');setTimeout(()=>t.classList.remove('active'),2500)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePlayer();if(e.key===' '&&currentVideo){e.preventDefault();togglePlay()}});
renderFeatured();renderVideos();
