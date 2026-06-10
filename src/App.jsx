import { useState, useEffect, useRef } from "react";

/* ─── DESIGN TOKENS ─────────────────────────────────────────── */
const T = {
  bg:       "#080A0E",
  surface:  "#0F1117",
  surfaceHi:"#161923",
  border:   "rgba(255,255,255,0.07)",
  orange:   "#FF6B35",
  amber:    "#F7931E",
  text:     "#E8ECF4",
  muted:    "#5A6478",
  dim:      "#9AA3B2",
};

/* ─── STATIC DATA ────────────────────────────────────────────── */
const DEPTS = [
  {id:"acct",  name:"Account Mgmt",   icon:"👥", color:"#FF6B35"},
  {id:"copy",  name:"Copywriting",    icon:"✍️",  color:"#F7931E"},
  {id:"design",name:"Design",         icon:"🎨",  color:"#E91E8C"},
  {id:"social",name:"Social Media",   icon:"📱",  color:"#00BCD4"},
  {id:"seo",   name:"SEO",            icon:"🔍",  color:"#4CAF50"},
  {id:"web",   name:"Web Dev",        icon:"💻",  color:"#2196F3"},
  {id:"ads",   name:"Paid Ads",       icon:"📊",  color:"#9C27B0"},
  {id:"video", name:"Video",          icon:"🎬",  color:"#FF5722"},
  {id:"hr",    name:"HR",             icon:"🏢",  color:"#607D8B"},
  {id:"finance",name:"Finance",       icon:"💰",  color:"#795548"},
];

const STATUS = {
  todo:        {label:"To Do",       color:"#5A6478", bg:"rgba(90,100,120,0.15)"},
  "in-progress":{label:"In Progress",color:"#F7931E", bg:"rgba(247,147,30,0.15)"},
  review:      {label:"In Review",   color:"#2196F3", bg:"rgba(33,150,243,0.15)"},
  approved:    {label:"Approved",    color:"#9C27B0", bg:"rgba(156,39,176,0.15)"},
  completed:   {label:"Completed",   color:"#4CAF50", bg:"rgba(76,175,80,0.15)"},
  blocked:     {label:"Blocked",     color:"#ef4444", bg:"rgba(239,68,68,0.15)"},
};

const PRIORITY = {
  critical:{label:"Critical", color:"#ef4444"},
  high:    {label:"High",     color:"#FF6B35"},
  medium:  {label:"Medium",   color:"#F7931E"},
  low:     {label:"Low",      color:"#4CAF50"},
};

const INIT_MEMBERS = [
  {id:1,  name:"You (Owner)",     role:"Owner",      dept:null,     avatar:"YO", email:"owner@trizone.in"},
  {id:2,  name:"Rahul Sharma",    role:"Director",   dept:"acct",   avatar:"RS", email:"rahul@trizone.in"},
  {id:3,  name:"Priya Mehta",     role:"Director",   dept:"design", avatar:"PM", email:"priya@trizone.in"},
  {id:4,  name:"Arjun Patel",     role:"Director",   dept:"web",    avatar:"AP", email:"arjun@trizone.in"},
  {id:5,  name:"Sneha Joshi",     role:"Team Lead",  dept:"copy",   avatar:"SJ", email:"sneha@trizone.in"},
  {id:6,  name:"Dev Kapoor",      role:"Team Lead",  dept:"seo",    avatar:"DK", email:"dev@trizone.in"},
  {id:7,  name:"Naina Shah",      role:"Team Lead",  dept:"social", avatar:"NS", email:"naina@trizone.in"},
  {id:8,  name:"Rohan Gupta",     role:"Team Lead",  dept:"ads",    avatar:"RG", email:"rohan@trizone.in"},
  {id:9,  name:"Kavya Iyer",      role:"Deputy Lead",dept:"copy",   avatar:"KI", email:"kavya@trizone.in"},
  {id:10, name:"Amit Verma",      role:"Deputy Lead",dept:"design", avatar:"AV", email:"amit@trizone.in"},
  {id:11, name:"Pooja Singh",     role:"Member",     dept:"social", avatar:"PS", email:"pooja@trizone.in"},
  {id:12, name:"Nikhil Rao",      role:"Member",     dept:"web",    avatar:"NR", email:"nikhil@trizone.in"},
  {id:13, name:"Divya Nair",      role:"Member",     dept:"design", avatar:"DN", email:"divya@trizone.in"},
  {id:14, name:"Saurabh Malik",   role:"Member",     dept:"video",  avatar:"SM", email:"saurabh@trizone.in"},
  {id:15, name:"Anita Desai",     role:"Team Lead",  dept:"hr",     avatar:"AD", email:"anita@trizone.in"},
];

const INIT_PROJECTS = [
  {id:1, name:"Panasonic Q3 Campaign",  client:"Panasonic",     status:"active",    priority:"high",   deadline:"2026-07-15", depts:["design","copy","social","ads"], progress:65, budget:250000, spent:162500, milestones:[{id:1,title:"Creative Brief",done:true},{id:2,title:"Concept Approval",done:true},{id:3,title:"Production",done:false},{id:4,title:"Launch",done:false}], goal:"Drive 30% brand recall improvement across Gujarat", startDate:"2026-05-01"},
  {id:2, name:"HCG Hospital Rebranding",client:"HCG Hospitals", status:"active",    priority:"high",   deadline:"2026-08-01", depts:["design","copy","web"],           progress:40, budget:180000, spent:72000,  milestones:[{id:1,title:"Brand Audit",done:true},{id:2,title:"Logo Design",done:false},{id:3,title:"Brand Manual",done:false}], goal:"Complete visual identity overhaul across all touchpoints", startDate:"2026-04-15"},
  {id:3, name:"Kotak Social Strategy",  client:"Kotak Mahindra",status:"review",    priority:"medium", deadline:"2026-06-20", depts:["social","copy","seo"],           progress:90, budget:80000,  spent:72000,  milestones:[{id:1,title:"Audit",done:true},{id:2,title:"Strategy Doc",done:true},{id:3,title:"Content Calendar",done:true}], goal:"Increase engagement rate by 45%", startDate:"2026-05-01"},
  {id:4, name:"Rann Utsav 2027 Website",client:"Tourism Dept",  status:"active",    priority:"medium", deadline:"2026-09-30", depts:["web","design","seo"],            progress:25, budget:350000, spent:87500,  milestones:[{id:1,title:"Wireframes",done:false},{id:2,title:"Design Comps",done:false},{id:3,title:"Development",done:false},{id:4,title:"SEO Optimisation",done:false}], goal:"Build Gujarat's #1 tourism micro-site", startDate:"2026-06-01"},
  {id:5, name:"Dr. Vaidya SEO Sprint",  client:"Dr. Vaidya's",  status:"completed", priority:"low",    deadline:"2026-05-30", depts:["seo","copy"],                    progress:100,budget:45000,  spent:45000,  milestones:[{id:1,title:"Audit",done:true},{id:2,title:"Fixes",done:true},{id:3,title:"Report",done:true}], goal:"Rank top 3 for 20 target keywords", startDate:"2026-04-01"},
];

const INIT_TASKS = [
  {id:1,  title:"Hero banner design (3 concepts)", project:1, dept:"design", assignee:10, status:"in-progress", priority:"high",     deadline:"2026-06-18", subtasks:[{id:1,title:"Concept A",done:true},{id:2,title:"Concept B",done:false},{id:3,title:"Concept C",done:false}], timeLogged:180, timeEstimate:480, deps:[], comments:[{id:1,user:"Priya Mehta",text:"Please use the new brand palette",time:"2h ago"}], tags:["creative","banner"]},
  {id:2,  title:"Product launch copy deck",        project:1, dept:"copy",   assignee:9,  status:"review",      priority:"high",     deadline:"2026-06-16", subtasks:[{id:1,title:"Headlines",done:true},{id:2,title:"Body copy",done:true}],                                            timeLogged:240, timeEstimate:300, deps:[1], comments:[{id:1,user:"Sneha Joshi",text:"Submitted for review",time:"1h ago"}],       tags:["copy","urgent"]},
  {id:3,  title:"Set up Meta Ad campaigns",        project:1, dept:"ads",    assignee:8,  status:"todo",        priority:"high",     deadline:"2026-06-22", subtasks:[{id:1,title:"Audience setup",done:false},{id:2,title:"Ad creative upload",done:false}],                            timeLogged:0,   timeEstimate:240, deps:[1,2], comments:[],                                                                                              tags:["ads","meta"]},
  {id:4,  title:"June content calendar",           project:1, dept:"social", assignee:11, status:"in-progress", priority:"medium",   deadline:"2026-06-19", subtasks:[],                                                                                                                  timeLogged:90,  timeEstimate:180, deps:[], comments:[],                                                                                              tags:["social"]},
  {id:5,  title:"Logo redesign — 3 concepts",      project:2, dept:"design", assignee:3,  status:"review",      priority:"high",     deadline:"2026-06-17", subtasks:[{id:1,title:"Concept 1",done:true},{id:2,title:"Concept 2",done:true},{id:3,title:"Concept 3",done:true}],          timeLogged:360, timeEstimate:360, deps:[], comments:[{id:1,user:"Rahul Sharma",text:"Client loves concept 2",time:"3h ago"}],        tags:["logo","branding"]},
  {id:6,  title:"Brand voice guidelines",          project:2, dept:"copy",   assignee:5,  status:"todo",        priority:"medium",   deadline:"2026-06-25", subtasks:[],                                                                                                                  timeLogged:0,   timeEstimate:240, deps:[5], comments:[],                                                                                              tags:["brand"]},
  {id:7,  title:"Kotak Instagram posts — June",   project:3, dept:"social", assignee:7,  status:"completed",   priority:"medium",   deadline:"2026-06-10", subtasks:[{id:1,title:"15 posts designed",done:true}],                                                                        timeLogged:200, timeEstimate:200, deps:[], comments:[],                                                                                              tags:["instagram"]},
  {id:8,  title:"SEO audit report",               project:3, dept:"seo",    assignee:6,  status:"completed",   priority:"low",      deadline:"2026-06-08", subtasks:[],                                                                                                                  timeLogged:120, timeEstimate:120, deps:[], comments:[],                                                                                              tags:["seo","audit"]},
  {id:9,  title:"Homepage wireframe",             project:4, dept:"web",    assignee:12, status:"in-progress", priority:"medium",   deadline:"2026-06-30", subtasks:[{id:1,title:"Mobile",done:false},{id:2,title:"Desktop",done:true}],                                                  timeLogged:150, timeEstimate:300, deps:[], comments:[],                                                                                              tags:["wireframe","ux"]},
  {id:10, title:"Keyword research & mapping",     project:4, dept:"seo",    assignee:6,  status:"todo",        priority:"low",      deadline:"2026-07-05", subtasks:[],                                                                                                                  timeLogged:0,   timeEstimate:180, deps:[], comments:[],                                                                                              tags:["seo","research"]},
  {id:11, title:"Panasonic TV spot — 30sec edit", project:1, dept:"video",  assignee:14, status:"todo",        priority:"critical", deadline:"2026-06-21", subtasks:[{id:1,title:"Raw footage review",done:false},{id:2,title:"First cut",done:false},{id:3,title:"Final export",done:false}], timeLogged:0, timeEstimate:600, deps:[], comments:[], tags:["video","urgent"]},
];

const INIT_GOALS = [
  {id:1, title:"Q2 Revenue Target",         dept:null,    target:100, current:72, unit:"₹L", deadline:"2026-06-30", linked:[1,2,3]},
  {id:2, title:"Client Retention Rate",     dept:"acct",  target:95,  current:91, unit:"%",  deadline:"2026-12-31", linked:[1,2]},
  {id:3, title:"Design Output Quality",     dept:"design",target:50,  current:37, unit:"creatives", deadline:"2026-06-30", linked:[1,2]},
  {id:4, title:"Organic Traffic Growth",    dept:"seo",   target:40,  current:28, unit:"%",  deadline:"2026-09-30", linked:[3,4]},
];

const INIT_AUTOMATIONS = [
  {id:1, name:"Auto-assign review",       trigger:"Status → In Progress", action:"Notify Team Lead", active:true,  runs:47},
  {id:2, name:"Overdue alert",            trigger:"Deadline passed",       action:"Alert Director + Member", active:true, runs:12},
  {id:3, name:"Approval chain",           trigger:"Status → Review",       action:"Add to Approvals queue", active:true, runs:23},
  {id:4, name:"Budget 80% alert",         trigger:"Spent > 80% budget",    action:"Notify Finance + Director", active:false, runs:3},
  {id:5, name:"Task completion celebrate",trigger:"All subtasks done",      action:"Mark parent complete", active:true, runs:18},
];

const INIT_NOTIFS = [
  {id:1, text:"Priya Mehta submitted Logo Redesign for review", time:"2m ago", read:false, type:"review"},
  {id:2, text:"Task 'TV Spot' is due in 3 days", time:"1h ago", read:false, type:"deadline"},
  {id:3, text:"Rahul Sharma commented on Panasonic banner", time:"2h ago", read:true, type:"comment"},
  {id:4, text:"Kotak Social Strategy approved by Director", time:"5h ago", read:true, type:"approved"},
  {id:5, text:"Budget alert: HCG Rebranding at 80% spend", time:"1d ago", read:true, type:"budget"},
];

/* ─── HELPERS ────────────────────────────────────────────────── */
const dept  = id => DEPTS.find(d=>d.id===id);
const mem   = (id,list)=>list.find(m=>m.id===id);
const fmtH  = min=>`${Math.floor(min/60)}h ${min%60}m`;

/* ─── MINI UI ────────────────────────────────────────────────── */
function Av({initials,color="#FF6B35",size=32,ring=false}){
  return <div style={{width:size,height:size,borderRadius:"50%",background:color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*.32,fontWeight:800,color:"#fff",flexShrink:0,border:ring?`2px solid ${color}44`:"none"}}>{initials}</div>;
}
function Badge({status}){
  const c=STATUS[status]||STATUS.todo;
  return <span style={{padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,color:c.color,background:c.bg,border:`1px solid ${c.color}40`,whiteSpace:"nowrap"}}>{c.label}</span>;
}
function PriDot({priority}){
  const c=PRIORITY[priority]||PRIORITY.medium;
  return <span style={{display:"flex",alignItems:"center",gap:5,fontSize:12,color:c.color,fontWeight:700,whiteSpace:"nowrap"}}><span style={{width:7,height:7,borderRadius:"50%",background:c.color,display:"inline-block"}}/>{c.label}</span>;
}
function Ring({val,size=44,stroke=4,color="#FF6B35"}){
  const r=(size-stroke)/2,circ=2*Math.PI*r,off=circ-(val/100)*circ;
  return <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke}/>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" style={{transition:"stroke-dashoffset .6s ease"}}/>
    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" style={{fill:"#fff",fontSize:size*.22,fontFamily:"inherit",transform:"rotate(90deg)",transformOrigin:"center"}}>{val}%</text>
  </svg>;
}
function Bar({val,color="#FF6B35",h=6}){
  return <div style={{height:h,background:"rgba(255,255,255,0.06)",borderRadius:h,overflow:"hidden"}}>
    <div style={{height:"100%",width:`${Math.min(val,100)}%`,background:color,borderRadius:h,transition:"width .8s ease"}}/>
  </div>;
}
function Pill({label,color}){
  return <span style={{padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,color,background:`${color}18`,border:`1px solid ${color}30`}}>{label}</span>;
}
function Inp({label,value,onChange,placeholder,type="text",style={}}){
  return <div style={{display:"flex",flexDirection:"column",gap:5,...style}}>
    {label&&<label style={{fontSize:12,color:T.muted,fontWeight:700}}>{label}</label>}
    <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      style={{padding:"10px 14px",background:"rgba(255,255,255,0.05)",border:`1px solid rgba(255,107,53,.2)`,borderRadius:8,color:T.text,fontSize:13,outline:"none"}}/>
  </div>;
}
function Sel({label,value,onChange,children,style={}}){
  return <div style={{display:"flex",flexDirection:"column",gap:5,...style}}>
    {label&&<label style={{fontSize:12,color:T.muted,fontWeight:700}}>{label}</label>}
    <select value={value} onChange={e=>onChange(e.target.value)}
      style={{padding:"10px 14px",background:"#161923",border:`1px solid rgba(255,107,53,.2)`,borderRadius:8,color:T.text,fontSize:13,outline:"none",cursor:"pointer"}}>{children}</select>
  </div>;
}
function Modal({title,onClose,children,wide=false}){
  return <div style={{position:"fixed",inset:0,zIndex:2000,background:"rgba(0,0,0,.75)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={e=>e.target===e.currentTarget&&onClose()}>
    <div style={{background:T.surface,borderRadius:16,padding:24,width:"100%",maxWidth:wide?720:480,border:`1px solid rgba(255,107,53,.2)`,maxHeight:"88vh",overflowY:"auto",animation:"fadeUp .25s ease"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:17,color:T.text}}>{title}</div>
        <button onClick={onClose} style={{background:"none",border:"none",color:T.muted,cursor:"pointer",fontSize:22,lineHeight:1}}>×</button>
      </div>
      {children}
    </div>
  </div>;
}
const PrimaryBtn=({children,onClick,style={}})=><button className="btn-p" onClick={onClick} style={{padding:"10px 20px",background:"linear-gradient(135deg,#FF6B35,#F7931E)",border:"none",borderRadius:9,color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer",...style}}>{children}</button>;
const GhostBtn =({children,onClick,style={}})=><button onClick={onClick} style={{padding:"9px 16px",background:"rgba(255,255,255,.05)",border:`1px solid ${T.border}`,borderRadius:9,color:T.dim,fontWeight:600,fontSize:13,cursor:"pointer",...style}}>{children}</button>;

/* ─── MAIN APP ───────────────────────────────────────────────── */
export default function App(){
  const [view, setView]             = useState("dashboard");
  const [projects, setProjects]     = useState(INIT_PROJECTS);
  const [tasks, setTasks]           = useState(INIT_TASKS);
  const [members]                   = useState(INIT_MEMBERS);
  const [goals, setGoals]           = useState(INIT_GOALS);
  const [automations,setAutomations]= useState(INIT_AUTOMATIONS);
  const [notifs, setNotifs]         = useState(INIT_NOTIFS);
  const [toast, setToast]           = useState(null);
  const [sideOpen, setSideOpen]     = useState(true);
  const [notifOpen,setNotifOpen]    = useState(false);
  const [addTask,   setAddTask]     = useState(false);
  const [addProject,setAddProject]  = useState(false);
  const [selTask,   setSelTask]     = useState(null);
  const [selProject,setSelProject]  = useState(null);

  const fire=(msg,type="ok")=>{setToast({msg,type});setTimeout(()=>setToast(null),3000)};
  const unread=notifs.filter(n=>!n.read).length;

  const NAV=[
    {id:"dashboard", icon:"⊞", label:"Dashboard"},
    {id:"portfolio", icon:"🗂️", label:"Portfolio"},
    {id:"projects",  icon:"📁", label:"Projects"},
    {id:"board",     icon:"📌", label:"Kanban Board"},
    {id:"gantt",     icon:"📅", label:"Gantt / Timeline"},
    {id:"tasks",     icon:"✅", label:"All Tasks"},
    {id:"workload",  icon:"⚡", label:"Workload"},
    {id:"goals",     icon:"🎯", label:"Goals & OKRs"},
    {id:"departments",icon:"🏗️",label:"Departments"},
    {id:"team",      icon:"👥", label:"Team"},
    {id:"approvals", icon:"🔖", label:"Approvals"},
    {id:"time",      icon:"⏱️", label:"Time Tracking"},
    {id:"client",    icon:"🌐", label:"Client Portal"},
    {id:"automations",icon:"⚙️",label:"Automations"},
    {id:"reports",   icon:"📈", label:"Reports"},
  ];

  return(
    <div style={{display:"flex",height:"100vh",fontFamily:"'DM Sans','Segoe UI',sans-serif",background:T.bg,color:T.text,overflow:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Syne:wght@600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:rgba(255,107,53,.3);border-radius:2px}
        input,select,textarea{font-family:inherit}
        @keyframes fadeUp{from{transform:translateY(10px);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes slideIn{from{transform:translateX(-12px);opacity:0}to{transform:translateX(0);opacity:1}}
        @keyframes pop{0%{transform:scale(.95)}50%{transform:scale(1.03)}100%{transform:scale(1)}}
        .btn-p{transition:all .2s}.btn-p:hover{filter:brightness(1.1);transform:translateY(-1px)}
        .nav-btn{transition:all .2s}.nav-btn:hover{background:rgba(255,107,53,.08)!important;color:#FF6B35!important}
        .card-hover{transition:transform .2s,box-shadow .2s}.card-hover:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,0,0,.3)}
        .row-hover:hover{background:rgba(255,107,53,.05)!important}
        .chip-toggle:hover{filter:brightness(1.15)}
      `}</style>

      {/* SIDEBAR */}
      <aside style={{width:sideOpen?240:64,flexShrink:0,background:T.surface,borderRight:`1px solid ${T.border}`,display:"flex",flexDirection:"column",transition:"width .3s ease",overflow:"hidden"}}>
        <div style={{padding:"18px 14px 14px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#FF6B35,#F7931E)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:16,color:"#fff",flexShrink:0}}>T</div>
          {sideOpen&&<div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:14,color:"#fff",lineHeight:1.1}}>TRIZONE</div><div style={{fontSize:10,color:"#FF6B35",fontWeight:700,letterSpacing:".1em"}}>WORKSPACE</div></div>}
        </div>
        <nav style={{flex:1,padding:"10px 6px",overflowY:"auto"}}>
          {NAV.map(n=>(
            <button key={n.id} className="nav-btn" onClick={()=>setView(n.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:sideOpen?"9px 12px":"9px 0",justifyContent:sideOpen?"flex-start":"center",borderRadius:8,border:"none",cursor:"pointer",marginBottom:1,background:view===n.id?"rgba(255,107,53,.15)":"transparent",color:view===n.id?"#FF6B35":T.muted,fontWeight:view===n.id?700:500,fontSize:13,borderLeft:view===n.id?"3px solid #FF6B35":"3px solid transparent"}}>
              <span style={{fontSize:15,flexShrink:0}}>{n.icon}</span>
              {sideOpen&&<span style={{whiteSpace:"nowrap"}}>{n.label}</span>}
            </button>
          ))}
        </nav>
        <button onClick={()=>setSideOpen(!sideOpen)} style={{margin:"6px",padding:"9px",borderRadius:7,border:`1px solid rgba(255,107,53,.15)`,background:"transparent",color:"#FF6B35",cursor:"pointer",fontSize:12,fontWeight:600}}>
          {sideOpen?"◀ Collapse":"▶"}
        </button>
        {sideOpen&&<div style={{padding:"10px 14px",borderTop:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:10}}>
          <Av initials="YO" size={34}/><div><div style={{fontSize:13,fontWeight:700,color:"#fff"}}>You</div><div style={{fontSize:11,color:"#FF6B35",fontWeight:700}}>Owner</div></div>
        </div>}
      </aside>

      {/* MAIN */}
      <main style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        {/* TOP BAR */}
        <header style={{padding:"0 22px",height:58,display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${T.border}`,background:T.bg,flexShrink:0}}>
          <div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:17,color:"#fff"}}>{NAV.find(n=>n.id===view)?.label||"Dashboard"}</div>
            <div style={{fontSize:11,color:T.muted}}>Monday, 8 June 2026 · Trizone Communications</div>
          </div>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            {view==="projects"&&<PrimaryBtn onClick={()=>setAddProject(true)}>+ New Project</PrimaryBtn>}
            {view==="tasks"&&<PrimaryBtn onClick={()=>setAddTask(true)}>+ Add Task</PrimaryBtn>}
            {view==="board"&&<PrimaryBtn onClick={()=>setAddTask(true)}>+ Add Task</PrimaryBtn>}
            <div style={{position:"relative"}}>
              <button onClick={()=>setNotifOpen(!notifOpen)} style={{width:38,height:38,borderRadius:9,background:"rgba(255,107,53,.08)",border:`1px solid rgba(255,107,53,.15)`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:16}}>🔔</button>
              {unread>0&&<div style={{position:"absolute",top:-4,right:-4,width:18,height:18,borderRadius:"50%",background:"#FF6B35",fontSize:10,fontWeight:800,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center"}}>{unread}</div>}
              {notifOpen&&<NotifPanel notifs={notifs} setNotifs={setNotifs} onClose={()=>setNotifOpen(false)}/>}
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <div style={{flex:1,overflow:"auto",padding:22}}>
          {view==="dashboard"   &&<Dashboard   projects={projects} tasks={tasks} members={members} goals={goals} setView={setView}/>}
          {view==="portfolio"   &&<Portfolio   projects={projects} tasks={tasks} goals={goals}/>}
          {view==="projects"    &&<Projects    projects={projects} tasks={tasks} setProjects={setProjects} addProject={addProject} setAddProject={setAddProject} fire={fire} setSelProject={setSelProject} selProject={selProject}/>}
          {view==="board"       &&<Board       tasks={tasks} setTasks={setTasks} projects={projects} members={members} addTask={addTask} setAddTask={setAddTask} fire={fire}/>}
          {view==="gantt"       &&<GanttView   tasks={tasks} projects={projects}/>}
          {view==="tasks"       &&<TasksTable  tasks={tasks} setTasks={setTasks} projects={projects} members={members} addTask={addTask} setAddTask={setAddTask} fire={fire} setSelTask={setSelTask} selTask={selTask}/>}
          {view==="workload"    &&<Workload    tasks={tasks} members={members}/>}
          {view==="goals"       &&<GoalsView   goals={goals} setGoals={setGoals} projects={projects} fire={fire}/>}
          {view==="departments" &&<Departments tasks={tasks} members={members} projects={projects}/>}
          {view==="team"        &&<TeamView    members={members} tasks={tasks}/>}
          {view==="approvals"   &&<Approvals   tasks={tasks} setTasks={setTasks} members={members} projects={projects} fire={fire}/>}
          {view==="time"        &&<TimeTracking tasks={tasks} setTasks={setTasks} members={members} projects={projects} fire={fire}/>}
          {view==="client"      &&<ClientPortal projects={projects} tasks={tasks}/>}
          {view==="automations" &&<AutomationsView automations={automations} setAutomations={setAutomations} fire={fire}/>}
          {view==="reports"     &&<Reports     tasks={tasks} projects={projects} members={members} goals={goals}/>}
        </div>
      </main>

      {/* TASK DETAIL DRAWER */}
      {selTask&&<TaskDetail task={tasks.find(t=>t.id===selTask)} tasks={tasks} setTasks={setTasks} members={members} projects={projects} onClose={()=>setSelTask(null)} fire={fire}/>}

      {/* TOAST */}
      {toast&&<div style={{position:"fixed",bottom:24,right:24,zIndex:9999,padding:"13px 20px",borderRadius:12,background:toast.type==="ok"?"rgba(76,175,80,.15)":"rgba(239,68,68,.15)",border:`1px solid ${toast.type==="ok"?"#4CAF50":"#ef4444"}`,color:"#fff",fontSize:14,fontWeight:700,boxShadow:"0 8px 32px rgba(0,0,0,.4)",animation:"fadeUp .25s ease"}}>
        {toast.type==="ok"?"✅ ":"⚠️ "}{toast.msg}
      </div>}
    </div>
  );
}

/* ─── NOTIFICATION PANEL ─────────────────────────────────────── */
function NotifPanel({notifs,setNotifs,onClose}){
  const icons={review:"🔖",deadline:"⏰",comment:"💬",approved:"✅",budget:"💰"};
  return <div style={{position:"absolute",top:46,right:0,width:320,background:T.surfaceHi,border:`1px solid ${T.border}`,borderRadius:14,zIndex:1000,boxShadow:"0 16px 48px rgba(0,0,0,.5)",animation:"fadeUp .2s ease"}}>
    <div style={{padding:"14px 16px",borderBottom:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <span style={{fontWeight:700,fontSize:14}}>Notifications</span>
      <button onClick={()=>setNotifs(p=>p.map(n=>({...n,read:true})))} style={{background:"none",border:"none",color:"#FF6B35",fontSize:12,cursor:"pointer",fontWeight:700}}>Mark all read</button>
    </div>
    {notifs.map(n=>(
      <div key={n.id} onClick={()=>setNotifs(p=>p.map(x=>x.id===n.id?{...x,read:true}:x))} style={{padding:"12px 16px",borderBottom:`1px solid ${T.border}`,display:"flex",gap:10,cursor:"pointer",background:n.read?"transparent":"rgba(255,107,53,.05)"}}>
        <span style={{fontSize:18}}>{icons[n.type]||"📢"}</span>
        <div style={{flex:1}}><div style={{fontSize:12,color:n.read?T.dim:T.text,fontWeight:n.read?400:600}}>{n.text}</div><div style={{fontSize:11,color:T.muted,marginTop:3}}>{n.time}</div></div>
        {!n.read&&<div style={{width:8,height:8,borderRadius:"50%",background:"#FF6B35",marginTop:4,flexShrink:0}}/>}
      </div>
    ))}
  </div>;
}

/* ─── DASHBOARD ──────────────────────────────────────────────── */
function Dashboard({projects,tasks,members,goals,setView}){
  const active=projects.filter(p=>p.status==="active").length;
  const review=tasks.filter(t=>t.status==="review").length;
  const overdue=tasks.filter(t=>t.deadline<"2026-06-09"&&t.status!=="completed").length;
  const done=tasks.filter(t=>t.status==="completed").length;
  const totalHours=tasks.reduce((a,t)=>a+t.timeLogged,0);

  return <div style={{display:"flex",flexDirection:"column",gap:18}}>
    {/* KPI row */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14}}>
      {[
        {l:"Active Projects",v:active,       ic:"📁", col:"#FF6B35",sub:`${projects.length} total`},
        {l:"In Review",       v:review,       ic:"🔖", col:"#2196F3",sub:"Awaiting approval"},
        {l:"Overdue",         v:overdue,      ic:"⚠️", col:"#ef4444",sub:"Need attention"},
        {l:"Completed",       v:done,         ic:"✅", col:"#4CAF50",sub:`of ${tasks.length}`},
        {l:"Hours Logged",    v:fmtH(totalHours),ic:"⏱️",col:"#9C27B0",sub:"This sprint"},
      ].map((s,i)=>(
        <div key={i} className="card-hover" style={{background:T.surface,borderRadius:13,padding:"18px 20px",border:`1px solid ${s.col}22`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div>
              <div style={{fontSize:11,color:T.muted,fontWeight:700,marginBottom:5,textTransform:"uppercase",letterSpacing:".06em"}}>{s.l}</div>
              <div style={{fontSize:typeof s.v==="string"?22:34,fontWeight:800,color:"#fff",fontFamily:"'Syne',sans-serif",lineHeight:1}}>{s.v}</div>
              <div style={{fontSize:11,color:s.col,marginTop:5,fontWeight:700}}>{s.sub}</div>
            </div>
            <span style={{fontSize:26}}>{s.ic}</span>
          </div>
        </div>
      ))}
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:16}}>
      {/* Active Projects */}
      <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <span style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14}}>Active Projects</span>
          <button onClick={()=>setView("projects")} style={{fontSize:12,color:"#FF6B35",background:"none",border:"none",cursor:"pointer",fontWeight:700}}>View all →</button>
        </div>
        {projects.filter(p=>p.status!=="completed").map(p=>(
          <div key={p.id} style={{display:"flex",alignItems:"center",gap:14,marginBottom:12}}>
            <Ring val={p.progress} size={44} color={p.priority==="high"?"#FF6B35":p.priority==="medium"?"#F7931E":"#4CAF50"}/>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:13,fontWeight:700,color:"#fff",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div>
              <div style={{fontSize:11,color:T.muted}}>{p.client} · ₹{(p.spent/1000).toFixed(0)}K spent of ₹{(p.budget/1000).toFixed(0)}K</div>
              <Bar val={(p.spent/p.budget)*100} color={p.spent/p.budget>.9?"#ef4444":"#FF6B35"} h={4}/>
            </div>
            <Badge status={p.status}/>
          </div>
        ))}
      </div>

      {/* Goals */}
      <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>🎯 Goals & OKRs</div>
        {goals.map(g=>{
          const pct=Math.round((g.current/g.target)*100);
          return <div key={g.id} style={{marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontSize:12,color:T.text,fontWeight:600}}>{g.title}</span>
              <span style={{fontSize:12,color:"#FF6B35",fontWeight:700}}>{g.current}/{g.target}{g.unit}</span>
            </div>
            <Bar val={pct} color={pct>=80?"#4CAF50":pct>=50?"#F7931E":"#ef4444"}/>
          </div>;
        })}
      </div>
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      {/* Recent Tasks */}
      <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:12}}>Recent Tasks</div>
        {tasks.slice(0,6).map(t=>{
          const d=dept(t.dept);
          return <div key={t.id} className="row-hover" style={{display:"flex",alignItems:"center",gap:10,padding:"8px 4px",borderBottom:`1px solid ${T.border}`,cursor:"pointer"}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:PRIORITY[t.priority]?.color||"#666",flexShrink:0}}/>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:12,fontWeight:600,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.title}</div>
              <div style={{fontSize:11,color:T.muted}}>{d?.icon} {d?.name}</div>
            </div>
            <Badge status={t.status}/>
          </div>;
        })}
      </div>

      {/* Team Activity */}
      <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:12}}>Team Activity</div>
        {INIT_MEMBERS.slice(0,7).map(m=>{
          const d=dept(m.dept);
          const mt=tasks.filter(t=>t.assignee===m.id);
          const active=mt.filter(t=>t.status==="in-progress").length;
          return <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
            <Av initials={m.avatar} color={d?.color||"#FF6B35"} size={30}/>
            <div style={{flex:1}}>
              <div style={{fontSize:12,fontWeight:600,color:T.text}}>{m.name}</div>
              <div style={{fontSize:11,color:T.muted}}>{active} active · {mt.filter(t=>t.status==="completed").length} done</div>
            </div>
            <div style={{width:60}}><Bar val={mt.length?mt.filter(t=>t.status==="completed").length/mt.length*100:0} color={d?.color||"#FF6B35"} h={4}/></div>
          </div>;
        })}
      </div>
    </div>
  </div>;
}

/* ─── PORTFOLIO ──────────────────────────────────────────────── */
function Portfolio({projects,tasks,goals}){
  const total=projects.length;
  const totalBudget=projects.reduce((a,p)=>a+p.budget,0);
  const totalSpent=projects.reduce((a,p)=>a+p.spent,0);
  return <div style={{display:"flex",flexDirection:"column",gap:16}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
      {[
        {l:"Total Projects",v:total,col:"#FF6B35"},
        {l:"Total Budget",v:`₹${(totalBudget/100000).toFixed(1)}L`,col:"#4CAF50"},
        {l:"Total Spent",v:`₹${(totalSpent/100000).toFixed(1)}L`,col:"#F7931E"},
        {l:"Budget Utilisation",v:`${Math.round(totalSpent/totalBudget*100)}%`,col:totalSpent/totalBudget>.9?"#ef4444":"#2196F3"},
      ].map((s,i)=><div key={i} style={{background:T.surface,borderRadius:12,padding:16,border:`1px solid ${s.col}22`,textAlign:"center"}}>
        <div style={{fontSize:11,color:T.muted,fontWeight:700,marginBottom:4}}>{s.l}</div>
        <div style={{fontSize:28,fontWeight:800,color:s.col,fontFamily:"'Syne',sans-serif"}}>{s.v}</div>
      </div>)}
    </div>
    <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,marginBottom:16}}>Portfolio Overview</div>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{borderBottom:`1px solid ${T.border}`}}>
          {["Project","Client","Status","Priority","Progress","Budget","Spent","Due"].map(h=><th key={h} style={{padding:"9px 12px",textAlign:"left",fontSize:11,color:T.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:".06em"}}>{h}</th>)}
        </tr></thead>
        <tbody>
          {projects.map(p=>{
            const pTasks=tasks.filter(t=>t.project===p.id);
            return <tr key={p.id} className="row-hover" style={{borderBottom:`1px solid ${T.border}`,cursor:"pointer"}}>
              <td style={{padding:"11px 12px",fontSize:13,fontWeight:700,color:T.text}}>{p.name}</td>
              <td style={{padding:"11px 12px",fontSize:12,color:T.dim}}>{p.client}</td>
              <td style={{padding:"11px 12px"}}><Badge status={p.status}/></td>
              <td style={{padding:"11px 12px"}}><PriDot priority={p.priority}/></td>
              <td style={{padding:"11px 12px",width:120}}><div style={{display:"flex",alignItems:"center",gap:8}}><Bar val={p.progress} h={6}/><span style={{fontSize:11,color:"#FF6B35",fontWeight:700,flexShrink:0}}>{p.progress}%</span></div></td>
              <td style={{padding:"11px 12px",fontSize:12,color:"#4CAF50"}}>₹{(p.budget/1000).toFixed(0)}K</td>
              <td style={{padding:"11px 12px",fontSize:12,color:p.spent/p.budget>.9?"#ef4444":"#F7931E"}}>₹{(p.spent/1000).toFixed(0)}K</td>
              <td style={{padding:"11px 12px",fontSize:12,color:T.muted}}>{p.deadline}</td>
            </tr>;
          })}
        </tbody>
      </table>
    </div>
    {/* Milestones */}
    <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,marginBottom:14}}>Milestones Tracker</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14}}>
        {projects.filter(p=>p.status!=="completed").map(p=>(
          <div key={p.id} style={{background:T.surfaceHi,borderRadius:10,padding:14,border:`1px solid ${T.border}`}}>
            <div style={{fontSize:13,fontWeight:700,color:T.text,marginBottom:10}}>{p.name}</div>
            {p.milestones.map(m=><div key={m.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
              <div style={{width:18,height:18,borderRadius:"50%",border:`2px solid ${m.done?"#4CAF50":"rgba(255,255,255,.15)"}`,background:m.done?"#4CAF5020":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#4CAF50"}}>{m.done?"✓":""}</div>
              <span style={{fontSize:12,color:m.done?T.dim:T.text,textDecoration:m.done?"line-through":"none"}}>{m.title}</span>
            </div>)}
          </div>
        ))}
      </div>
    </div>
  </div>;
}

/* ─── PROJECTS ───────────────────────────────────────────────── */
function Projects({projects,tasks,setProjects,addProject,setAddProject,fire,selProject,setSelProject}){
  const [filter,setFilter]=useState("all");
  const [newP,setNewP]=useState({name:"",client:"",priority:"medium",deadline:"",depts:[],budget:""});
  const filtered=filter==="all"?projects:projects.filter(p=>p.status===filter);

  const handleAdd=()=>{
    if(!newP.name||!newP.client)return;
    setProjects(p=>[...p,{id:Date.now(),...newP,budget:parseInt(newP.budget)||0,spent:0,status:"active",progress:0,milestones:[],startDate:new Date().toISOString().slice(0,10),goal:""}]);
    setNewP({name:"",client:"",priority:"medium",deadline:"",depts:[],budget:""});
    setAddProject(false);fire("Project created!");
  };

  return <div>
    <div style={{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap"}}>
      {["all","active","review","completed"].map(f=><button key={f} onClick={()=>setFilter(f)} style={{padding:"7px 16px",borderRadius:8,border:"none",cursor:"pointer",fontSize:13,fontWeight:700,background:filter===f?"rgba(255,107,53,.2)":"rgba(255,255,255,.04)",color:filter===f?"#FF6B35":T.muted,transition:"all .2s"}}>{f.charAt(0).toUpperCase()+f.slice(1)}</button>)}
      <span style={{marginLeft:"auto",fontSize:13,color:T.muted,alignSelf:"center"}}>{filtered.length} projects</span>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16}}>
      {filtered.map(p=>{
        const ptasks=tasks.filter(t=>t.project===p.id);
        const budPct=p.budget>0?Math.round(p.spent/p.budget*100):0;
        return <div key={p.id} className="card-hover" onClick={()=>setSelProject(selProject===p.id?null:p.id)} style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${selProject===p.id?"#FF6B35":T.border}`,cursor:"pointer"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
            <div><div style={{fontSize:14,fontWeight:700,color:"#fff",marginBottom:3}}>{p.name}</div><div style={{fontSize:12,color:T.muted}}>{p.client}</div></div>
            <Badge status={p.status}/>
          </div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
            {p.depts.map(d=>{const dt=dept(d);return <Pill key={d} label={`${dt?.icon} ${dt?.name.split(" ")[0]}`} color={dt?.color||"#666"}/>;})}
          </div>
          <div style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:11,color:T.muted}}>Progress</span><span style={{fontSize:11,color:"#FF6B35",fontWeight:700}}>{p.progress}%</span></div>
            <Bar val={p.progress} color="linear-gradient(90deg,#FF6B35,#F7931E)"/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <span style={{fontSize:11,color:T.muted}}>Budget: ₹{(p.budget/1000).toFixed(0)}K</span>
            <span style={{fontSize:11,color:budPct>90?"#ef4444":"#4CAF50",fontWeight:700}}>{budPct}% used</span>
          </div>
          <Bar val={budPct} color={budPct>90?"#ef4444":"#4CAF50"} h={4}/>
          {selProject===p.id&&<div style={{marginTop:14,paddingTop:14,borderTop:`1px solid ${T.border}`}}>
            <div style={{fontSize:12,color:T.muted,fontWeight:700,marginBottom:8}}>MILESTONES</div>
            {p.milestones.map(m=><div key={m.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <div style={{width:16,height:16,borderRadius:"50%",border:`2px solid ${m.done?"#4CAF50":"rgba(255,255,255,.2)"}`,background:m.done?"rgba(76,175,80,.2)":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#4CAF50"}}>{m.done?"✓":""}</div>
              <span style={{fontSize:12,color:m.done?T.dim:T.text}}>{m.title}</span>
            </div>)}
            <div style={{marginTop:10,fontSize:12,color:T.dim}}>🎯 {p.goal}</div>
            <div style={{marginTop:6,fontSize:12,color:T.muted}}>📋 {ptasks.length} tasks · ✅ {ptasks.filter(t=>t.status==="completed").length} done</div>
          </div>}
        </div>;
      })}
    </div>
    {addProject&&<Modal title="New Project" onClose={()=>setAddProject(false)}>
      <div style={{display:"flex",flexDirection:"column",gap:13}}>
        <Inp label="Project Name" value={newP.name} onChange={v=>setNewP(p=>({...p,name:v}))} placeholder="e.g. Panasonic Summer Campaign"/>
        <Inp label="Client" value={newP.client} onChange={v=>setNewP(p=>({...p,client:v}))} placeholder="e.g. Panasonic India"/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Sel label="Priority" value={newP.priority} onChange={v=>setNewP(p=>({...p,priority:v}))}>
            {["critical","high","medium","low"].map(x=><option key={x} value={x}>{x.charAt(0).toUpperCase()+x.slice(1)}</option>)}
          </Sel>
          <Inp label="Deadline" type="date" value={newP.deadline} onChange={v=>setNewP(p=>({...p,deadline:v}))}/>
        </div>
        <Inp label="Budget (₹)" type="number" value={newP.budget} onChange={v=>setNewP(p=>({...p,budget:v}))} placeholder="e.g. 250000"/>
        <div><label style={{fontSize:12,color:T.muted,fontWeight:700,display:"block",marginBottom:8}}>Departments</label>
          <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
            {DEPTS.map(d=><button key={d.id} onClick={()=>setNewP(p=>({...p,depts:p.depts.includes(d.id)?p.depts.filter(x=>x!==d.id):[...p.depts,d.id]}))} style={{padding:"5px 11px",borderRadius:8,border:`1px solid ${newP.depts.includes(d.id)?d.color:T.border}`,background:newP.depts.includes(d.id)?`${d.color}20`:"transparent",color:newP.depts.includes(d.id)?d.color:T.muted,fontSize:12,cursor:"pointer",fontWeight:700,transition:"all .2s"}}>{d.icon} {d.name.split(" ")[0]}</button>)}
          </div>
        </div>
        <PrimaryBtn onClick={handleAdd} style={{marginTop:4,padding:12,fontSize:14}}>Create Project</PrimaryBtn>
      </div>
    </Modal>}
  </div>;
}

/* ─── KANBAN BOARD ───────────────────────────────────────────── */
function Board({tasks,setTasks,projects,members,addTask,setAddTask,fire}){
  const [projFilter,setProjFilter]=useState("all");
  const [dragging,setDragging]=useState(null);
  const cols=["todo","in-progress","review","approved","completed","blocked"];
  const filtered=projFilter==="all"?tasks:tasks.filter(t=>t.project===parseInt(projFilter));

  const onDrop=(status)=>{
    if(dragging===null)return;
    setTasks(p=>p.map(t=>t.id===dragging?{...t,status}:t));
    fire(`Task moved to ${STATUS[status].label}`);
    setDragging(null);
  };

  return <div>
    <div style={{display:"flex",gap:8,marginBottom:16,alignItems:"center"}}>
      <span style={{fontSize:13,color:T.muted,fontWeight:700}}>Filter:</span>
      <select value={projFilter} onChange={e=>setProjFilter(e.target.value)} style={{padding:"7px 12px",background:T.surfaceHi,border:`1px solid ${T.border}`,borderRadius:8,color:T.text,fontSize:13,outline:"none",cursor:"pointer"}}>
        <option value="all">All Projects</option>
        {projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
    </div>
    <div style={{display:"grid",gridTemplateColumns:`repeat(${cols.length},1fr)`,gap:12,minHeight:"60vh"}}>
      {cols.map(col=>{
        const colTasks=filtered.filter(t=>t.status===col);
        const cfg=STATUS[col];
        return <div key={col} onDragOver={e=>e.preventDefault()} onDrop={()=>onDrop(col)} style={{background:T.surface,borderRadius:12,padding:12,border:`1px solid ${T.border}`,minHeight:200}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div style={{display:"flex",alignItems:"center",gap:7}}>
              <div style={{width:10,height:10,borderRadius:"50%",background:cfg.color}}/>
              <span style={{fontSize:12,fontWeight:700,color:cfg.color}}>{cfg.label}</span>
            </div>
            <span style={{fontSize:11,color:T.muted,background:"rgba(255,255,255,.05)",padding:"2px 7px",borderRadius:10}}>{colTasks.length}</span>
          </div>
          {colTasks.map(t=>{
            const d=dept(t.dept);
            const m=mem(t.assignee,INIT_MEMBERS);
            return <div key={t.id} draggable onDragStart={()=>setDragging(t.id)} style={{background:T.surfaceHi,borderRadius:9,padding:11,marginBottom:8,border:`1px solid ${T.border}`,cursor:"grab",animation:"fadeUp .2s ease"}}>
              <div style={{fontSize:12,fontWeight:700,color:T.text,marginBottom:7,lineHeight:1.4}}>{t.title}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <PriDot priority={t.priority}/>
                <span style={{fontSize:10,color:T.muted}}>{t.deadline}</span>
              </div>
              {t.subtasks.length>0&&<div style={{marginBottom:7}}>
                <Bar val={t.subtasks.filter(s=>s.done).length/t.subtasks.length*100} color={d?.color||"#FF6B35"} h={3}/>
                <span style={{fontSize:10,color:T.muted}}>{t.subtasks.filter(s=>s.done).length}/{t.subtasks.length} subtasks</span>
              </div>}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:10,background:`${d?.color}18`,color:d?.color,padding:"2px 7px",borderRadius:7,fontWeight:700}}>{d?.icon} {d?.name.split(" ")[0]}</span>
                {m&&<Av initials={m.avatar} color={d?.color||"#FF6B35"} size={22}/>}
              </div>
              {t.comments.length>0&&<div style={{fontSize:10,color:T.muted,marginTop:5}}>💬 {t.comments.length}</div>}
            </div>;
          })}
        </div>;
      })}
    </div>
    {addTask&&<AddTaskModal tasks={tasks} setTasks={setTasks} projects={projects} onClose={()=>setAddTask(false)} fire={fire}/>}
  </div>;
}

/* ─── GANTT VIEW ─────────────────────────────────────────────── */
function GanttView({tasks,projects}){
  const today="2026-06-08";
  const start="2026-05-01";
  const end="2026-09-30";
  const totalDays=(new Date(end)-new Date(start))/(1000*86400);
  const offset=d=>Math.max(0,(new Date(d)-new Date(start))/(1000*86400));
  const dur=(s,e)=>Math.max(1,(new Date(e)-new Date(s))/(1000*86400));
  const todayOff=offset(today);

  return <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`,overflowX:"auto"}}>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,marginBottom:16}}>📅 Gantt / Timeline View</div>
    <div style={{minWidth:900}}>
      {/* Header months */}
      <div style={{display:"flex",marginBottom:8,paddingLeft:200}}>
        {["May","Jun","Jul","Aug","Sep"].map((m,i)=><div key={m} style={{flex:1,fontSize:11,color:T.muted,fontWeight:700,borderLeft:`1px solid ${T.border}`,paddingLeft:6}}>{m} 2026</div>)}
      </div>
      {/* Today line */}
      <div style={{position:"relative"}}>
        <div style={{position:"absolute",left:`calc(200px + ${(todayOff/totalDays)*100}%)`,top:0,bottom:0,width:2,background:"#FF6B35",zIndex:10,pointerEvents:"none"}}>
          <div style={{position:"absolute",top:-16,left:-16,fontSize:10,color:"#FF6B35",fontWeight:800,whiteSpace:"nowrap"}}>TODAY</div>
        </div>
        {/* Projects */}
        {projects.map(p=>{
          const pTasks=tasks.filter(t=>t.project===p.id);
          const earliest=pTasks.length?pTasks.reduce((a,t)=>t.deadline<a?t.deadline:a,pTasks[0].deadline):p.deadline;
          const pOff=offset(p.startDate||start);
          const pDur=dur(p.startDate||start,p.deadline);
          return <div key={p.id}>
            {/* Project row */}
            <div style={{display:"flex",alignItems:"center",marginBottom:4}}>
              <div style={{width:200,flexShrink:0,fontSize:12,fontWeight:700,color:T.text,paddingRight:10,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div>
              <div style={{flex:1,height:22,position:"relative"}}>
                <div style={{position:"absolute",left:`${(pOff/totalDays)*100}%`,width:`${(pDur/totalDays)*100}%`,height:"100%",background:"linear-gradient(90deg,#FF6B35,#F7931E)",borderRadius:4,display:"flex",alignItems:"center",paddingLeft:6}}>
                  <span style={{fontSize:10,color:"#fff",fontWeight:700,whiteSpace:"nowrap",overflow:"hidden"}}>{p.progress}%</span>
                </div>
              </div>
            </div>
            {/* Task rows */}
            {pTasks.map(t=>{
              const tOff=offset(t.deadline)-Math.max(1,(t.timeEstimate/60/8));
              const tDur=Math.max(1,t.timeEstimate/60/8);
              const d=dept(t.dept);
              return <div key={t.id} style={{display:"flex",alignItems:"center",marginBottom:3}}>
                <div style={{width:200,flexShrink:0,fontSize:11,color:T.dim,paddingLeft:12,paddingRight:10,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>↳ {t.title}</div>
                <div style={{flex:1,height:16,position:"relative"}}>
                  <div style={{position:"absolute",left:`${(Math.max(0,tOff)/totalDays)*100}%`,width:`${(tDur/totalDays)*100}%`,height:"100%",background:`${d?.color||"#666"}60`,borderRadius:3,border:`1px solid ${d?.color||"#666"}`,cursor:"pointer"}}>
                    {t.status==="completed"&&<div style={{position:"absolute",inset:0,background:"rgba(76,175,80,.3)",borderRadius:3}}/>}
                  </div>
                </div>
              </div>;
            })}
            <div style={{height:8}}/>
          </div>;
        })}
      </div>
      <div style={{display:"flex",gap:16,marginTop:12,paddingLeft:200,flexWrap:"wrap"}}>
        {[["Project timeline","linear-gradient(90deg,#FF6B35,#F7931E)"],["Task","rgba(255,107,53,.4)"],["Completed task","rgba(76,175,80,.4)"],["Today","#FF6B35"]].map(([l,c])=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:6,fontSize:11,color:T.muted}}>
            <div style={{width:l==="Today"?2:20,height:l==="Today"?14:10,background:c,borderRadius:l==="Today"?0:3}}/>
            {l}
          </div>
        ))}
      </div>
    </div>
  </div>;
}

/* ─── TASK TABLE ─────────────────────────────────────────────── */
function TasksTable({tasks,setTasks,projects,members,addTask,setAddTask,fire,selTask,setSelTask}){
  const [statusF,setStatusF]=useState("all");
  const [deptF,setDeptF]=useState("all");
  const [search,setSearch]=useState("");

  const filtered=tasks.filter(t=>{
    const sOk=statusF==="all"||t.status===statusF;
    const dOk=deptF==="all"||t.dept===deptF;
    const qOk=!search||t.title.toLowerCase().includes(search.toLowerCase());
    return sOk&&dOk&&qOk;
  });

  const updateStatus=(id,status)=>{setTasks(p=>p.map(t=>t.id===id?{...t,status}:t));fire(`Moved to ${STATUS[status].label}`);};

  return <div>
    {/* Filters bar */}
    <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search tasks…" style={{padding:"8px 14px",background:T.surfaceHi,border:`1px solid ${T.border}`,borderRadius:8,color:T.text,fontSize:13,outline:"none",width:200}}/>
      <select value={statusF} onChange={e=>setStatusF(e.target.value)} style={{padding:"8px 12px",background:T.surfaceHi,border:`1px solid ${T.border}`,borderRadius:8,color:T.text,fontSize:13,outline:"none",cursor:"pointer"}}>
        <option value="all">All Status</option>
        {Object.entries(STATUS).map(([k,v])=><option key={k} value={k}>{v.label} ({tasks.filter(t=>t.status===k).length})</option>)}
      </select>
      <select value={deptF} onChange={e=>setDeptF(e.target.value)} style={{padding:"8px 12px",background:T.surfaceHi,border:`1px solid ${T.border}`,borderRadius:8,color:T.text,fontSize:13,outline:"none",cursor:"pointer"}}>
        <option value="all">All Departments</option>
        {DEPTS.map(d=><option key={d.id} value={d.id}>{d.icon} {d.name}</option>)}
      </select>
      <span style={{marginLeft:"auto",fontSize:13,color:T.muted}}>{filtered.length} tasks</span>
    </div>

    <div style={{background:T.surface,borderRadius:13,border:`1px solid ${T.border}`,overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{borderBottom:`1px solid ${T.border}`,background:"rgba(255,255,255,.02)"}}>
          {["Task","Dept","Assignee","Priority","Status","Time","Deps","Due","Action"].map(h=><th key={h} style={{padding:"11px 14px",textAlign:"left",fontSize:11,color:T.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:".06em",whiteSpace:"nowrap"}}>{h}</th>)}
        </tr></thead>
        <tbody>
          {filtered.map(t=>{
            const d=dept(t.dept);
            const m=mem(t.assignee,members);
            const pct=t.timeEstimate>0?Math.min(100,Math.round(t.timeLogged/t.timeEstimate*100)):0;
            return <tr key={t.id} className="row-hover" style={{borderBottom:`1px solid ${T.border}`,cursor:"pointer"}} onClick={()=>setSelTask(t.id)}>
              <td style={{padding:"10px 14px",maxWidth:220}}>
                <div style={{fontSize:13,fontWeight:600,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.title}</div>
                {t.subtasks.length>0&&<div style={{fontSize:11,color:T.muted}}>{t.subtasks.filter(s=>s.done).length}/{t.subtasks.length} subtasks</div>}
                {t.tags.length>0&&<div style={{display:"flex",gap:4,marginTop:3,flexWrap:"wrap"}}>{t.tags.map(tg=><span key={tg} style={{fontSize:10,background:"rgba(255,255,255,.05)",color:T.dim,padding:"1px 6px",borderRadius:4}}>{tg}</span>)}</div>}
              </td>
              <td style={{padding:"10px 14px"}}><Pill label={`${d?.icon} ${d?.name.split(" ")[0]}`} color={d?.color||"#666"}/></td>
              <td style={{padding:"10px 14px"}}>{m&&<div style={{display:"flex",alignItems:"center",gap:7}}><Av initials={m.avatar} color={d?.color||"#FF6B35"} size={26}/><span style={{fontSize:12,color:T.dim}}>{m.name.split(" ")[0]}</span></div>}</td>
              <td style={{padding:"10px 14px"}}><PriDot priority={t.priority}/></td>
              <td style={{padding:"10px 14px"}}><Badge status={t.status}/></td>
              <td style={{padding:"10px 14px",width:100}}>
                <div style={{fontSize:11,color:T.muted,marginBottom:3}}>{fmtH(t.timeLogged)} / {fmtH(t.timeEstimate)}</div>
                <Bar val={pct} color={pct>100?"#ef4444":"#4CAF50"} h={3}/>
              </td>
              <td style={{padding:"10px 14px",fontSize:11,color:t.deps.length?"#F7931E":T.muted}}>{t.deps.length?`🔗 ${t.deps.length} deps`:"—"}</td>
              <td style={{padding:"10px 14px",fontSize:12,color:t.deadline<"2026-06-09"&&t.status!=="completed"?"#ef4444":T.muted,whiteSpace:"nowrap"}}>{t.deadline}</td>
              <td style={{padding:"10px 14px"}} onClick={e=>e.stopPropagation()}>
                <select value={t.status} onChange={e=>updateStatus(t.id,e.target.value)} style={{padding:"4px 8px",background:"#1a1d24",border:`1px solid ${T.border}`,borderRadius:6,color:T.text,fontSize:11,outline:"none",cursor:"pointer"}}>
                  {Object.entries(STATUS).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
                </select>
              </td>
            </tr>;
          })}
        </tbody>
      </table>
      {filtered.length===0&&<div style={{padding:40,textAlign:"center",color:T.muted}}>No tasks found</div>}
    </div>
    {addTask&&<AddTaskModal tasks={tasks} setTasks={setTasks} projects={projects} onClose={()=>setAddTask(false)} fire={fire}/>}
  </div>;
}

/* ─── TASK DETAIL DRAWER ─────────────────────────────────────── */
function TaskDetail({task,tasks,setTasks,members,projects,onClose,fire}){
  if(!task)return null;
  const d=dept(task.dept);
  const m=mem(task.assignee,members);
  const proj=projects.find(p=>p.id===task.project);
  const [comment,setComment]=useState("");
  const [timeAdd,setTimeAdd]=useState("");

  const addComment=()=>{
    if(!comment.trim())return;
    setTasks(p=>p.map(t=>t.id===task.id?{...t,comments:[...t.comments,{id:Date.now(),user:"You",text:comment,time:"Just now"}]}:t));
    setComment("");fire("Comment added!");
  };
  const toggleSub=(sid)=>setTasks(p=>p.map(t=>t.id===task.id?{...t,subtasks:t.subtasks.map(s=>s.id===sid?{...s,done:!s.done}:s)}:t));
  const logTime=()=>{
    const min=parseInt(timeAdd);
    if(!min)return;
    setTasks(p=>p.map(t=>t.id===task.id?{...t,timeLogged:t.timeLogged+min}:t));
    setTimeAdd("");fire(`${min} mins logged!`);
  };

  return <div style={{position:"fixed",top:0,right:0,bottom:0,width:420,background:T.surface,borderLeft:`1px solid ${T.border}`,zIndex:1500,display:"flex",flexDirection:"column",overflowY:"auto",animation:"slideIn .25s ease"}}>
    <div style={{padding:"18px 20px",borderBottom:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexShrink:0}}>
      <div style={{flex:1,paddingRight:10}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:16,color:"#fff",marginBottom:6}}>{task.title}</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <Badge status={task.status}/>
          <PriDot priority={task.priority}/>
        </div>
      </div>
      <button onClick={onClose} style={{background:"none",border:"none",color:T.muted,cursor:"pointer",fontSize:22}}>×</button>
    </div>
    <div style={{padding:"16px 20px",flex:1,overflowY:"auto"}}>
      {/* Meta */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
        {[["Project",proj?.name],["Client",proj?.client],["Department",`${d?.icon} ${d?.name}`],["Assignee",m?.name],["Due Date",task.deadline],["Dependencies",task.deps.length?`${task.deps.length} tasks`:"None"]].map(([k,v])=>(
          <div key={k}><div style={{fontSize:11,color:T.muted,fontWeight:700,marginBottom:3}}>{k}</div><div style={{fontSize:13,color:T.text,fontWeight:600}}>{v||"—"}</div></div>
        ))}
      </div>

      {/* Time tracking */}
      <div style={{background:T.surfaceHi,borderRadius:10,padding:14,marginBottom:14}}>
        <div style={{fontSize:12,color:T.muted,fontWeight:700,marginBottom:8}}>⏱️ TIME TRACKING</div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
          <span style={{fontSize:13,color:T.text}}>Logged: <b style={{color:"#FF6B35"}}>{fmtH(task.timeLogged)}</b></span>
          <span style={{fontSize:13,color:T.text}}>Est: <b style={{color:T.dim}}>{fmtH(task.timeEstimate)}</b></span>
        </div>
        <Bar val={task.timeEstimate>0?Math.min(100,(task.timeLogged/task.timeEstimate)*100):0} color="#FF6B35"/>
        <div style={{display:"flex",gap:8,marginTop:10}}>
          <input value={timeAdd} onChange={e=>setTimeAdd(e.target.value)} placeholder="Minutes to log" style={{flex:1,padding:"7px 10px",background:"rgba(255,255,255,.05)",border:`1px solid ${T.border}`,borderRadius:7,color:T.text,fontSize:12,outline:"none"}}/>
          <PrimaryBtn onClick={logTime} style={{padding:"7px 14px",fontSize:12}}>+ Log</PrimaryBtn>
        </div>
      </div>

      {/* Subtasks */}
      {task.subtasks.length>0&&<div style={{marginBottom:14}}>
        <div style={{fontSize:12,color:T.muted,fontWeight:700,marginBottom:8}}>SUBTASKS ({task.subtasks.filter(s=>s.done).length}/{task.subtasks.length})</div>
        <Bar val={task.subtasks.filter(s=>s.done).length/task.subtasks.length*100} color={d?.color||"#FF6B35"} h={4}/>
        <div style={{marginTop:8}}>
          {task.subtasks.map(s=><div key={s.id} onClick={()=>toggleSub(s.id)} style={{display:"flex",alignItems:"center",gap:9,padding:"7px 0",borderBottom:`1px solid ${T.border}`,cursor:"pointer"}}>
            <div style={{width:18,height:18,borderRadius:5,border:`2px solid ${s.done?"#4CAF50":T.muted}`,background:s.done?"rgba(76,175,80,.2)":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#4CAF50",flexShrink:0}}>{s.done?"✓":""}</div>
            <span style={{fontSize:13,color:s.done?T.dim:T.text,textDecoration:s.done?"line-through":"none"}}>{s.title}</span>
          </div>)}
        </div>
      </div>}

      {/* Tags */}
      {task.tags.length>0&&<div style={{marginBottom:14}}>
        <div style={{fontSize:12,color:T.muted,fontWeight:700,marginBottom:8}}>TAGS</div>
        <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>{task.tags.map(tg=><span key={tg} style={{fontSize:12,background:"rgba(255,107,53,.1)",color:"#FF6B35",padding:"3px 10px",borderRadius:8,fontWeight:700}}>#{tg}</span>)}</div>
      </div>}

      {/* Comments */}
      <div>
        <div style={{fontSize:12,color:T.muted,fontWeight:700,marginBottom:10}}>COMMENTS ({task.comments.length})</div>
        {task.comments.map(c=><div key={c.id} style={{display:"flex",gap:9,marginBottom:10}}>
          <Av initials={c.user.split(" ").map(w=>w[0]).join("")} size={30}/>
          <div style={{flex:1}}>
            <div style={{fontSize:12,fontWeight:700,color:T.text}}>{c.user} <span style={{color:T.muted,fontWeight:400}}>{c.time}</span></div>
            <div style={{fontSize:13,color:T.dim,marginTop:2}}>{c.text}</div>
          </div>
        </div>)}
        <div style={{display:"flex",gap:8,marginTop:10}}>
          <input value={comment} onChange={e=>setComment(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addComment()} placeholder="Add a comment…" style={{flex:1,padding:"9px 12px",background:"rgba(255,255,255,.05)",border:`1px solid ${T.border}`,borderRadius:8,color:T.text,fontSize:13,outline:"none"}}/>
          <PrimaryBtn onClick={addComment} style={{padding:"9px 14px",fontSize:12}}>Send</PrimaryBtn>
        </div>
      </div>
    </div>
  </div>;
}

/* ─── ADD TASK MODAL ─────────────────────────────────────────── */
function AddTaskModal({tasks,setTasks,projects,onClose,fire}){
  const [t,setT]=useState({title:"",project:"",dept:"",assignee:"",status:"todo",priority:"medium",deadline:"",timeEstimate:"",tags:"",subtasks:""});
  const add=()=>{
    if(!t.title||!t.dept)return;
    const subs=t.subtasks?t.subtasks.split(",").filter(Boolean).map((s,i)=>({id:i+1,title:s.trim(),done:false})):[];
    const tgs=t.tags?t.tags.split(",").filter(Boolean).map(s=>s.trim()):[];
    setTasks(p=>[...p,{id:Date.now(),...t,project:parseInt(t.project)||1,assignee:parseInt(t.assignee)||1,timeEstimate:parseInt(t.timeEstimate)||120,timeLogged:0,subtasks:subs,tags:tgs,deps:[],comments:[]}]);
    onClose();fire("Task added!");
  };
  return <Modal title="Add New Task" onClose={onClose}>
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Inp label="Task Title" value={t.title} onChange={v=>setT(p=>({...p,title:v}))} placeholder="e.g. Design homepage banner"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Sel label="Project" value={t.project} onChange={v=>setT(p=>({...p,project:v}))}>
          <option value="">Select…</option>
          {projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
        </Sel>
        <Sel label="Department" value={t.dept} onChange={v=>setT(p=>({...p,dept:v}))}>
          <option value="">Select…</option>
          {DEPTS.map(d=><option key={d.id} value={d.id}>{d.icon} {d.name}</option>)}
        </Sel>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Sel label="Assignee" value={t.assignee} onChange={v=>setT(p=>({...p,assignee:v}))}>
          <option value="">Select…</option>
          {INIT_MEMBERS.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}
        </Sel>
        <Sel label="Priority" value={t.priority} onChange={v=>setT(p=>({...p,priority:v}))}>
          {["critical","high","medium","low"].map(x=><option key={x} value={x}>{x.charAt(0).toUpperCase()+x.slice(1)}</option>)}
        </Sel>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Inp label="Deadline" type="date" value={t.deadline} onChange={v=>setT(p=>({...p,deadline:v}))}/>
        <Inp label="Est. Minutes" type="number" value={t.timeEstimate} onChange={v=>setT(p=>({...p,timeEstimate:v}))} placeholder="e.g. 240"/>
      </div>
      <Inp label="Subtasks (comma-separated)" value={t.subtasks} onChange={v=>setT(p=>({...p,subtasks:v}))} placeholder="e.g. Draft copy, Review, Finalise"/>
      <Inp label="Tags (comma-separated)" value={t.tags} onChange={v=>setT(p=>({...p,tags:v}))} placeholder="e.g. urgent, social, creative"/>
      <PrimaryBtn onClick={add} style={{marginTop:4,padding:12,fontSize:14}}>Add Task</PrimaryBtn>
    </div>
  </Modal>;
}

/* ─── WORKLOAD ───────────────────────────────────────────────── */
function Workload({tasks,members}){
  const maxTasks=8;
  return <div style={{display:"flex",flexDirection:"column",gap:16}}>
    <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,marginBottom:16}}>⚡ Team Workload & Capacity</div>
      {members.map(m=>{
        const d=dept(m.dept);
        const mt=tasks.filter(t=>t.assignee===m.id&&t.status!=="completed");
        const load=Math.min(100,Math.round((mt.length/maxTasks)*100));
        const overloaded=mt.length>maxTasks;
        const estHours=mt.reduce((a,t)=>a+(t.timeEstimate-t.timeLogged),0);
        return <div key={m.id} style={{display:"flex",alignItems:"center",gap:14,marginBottom:14,padding:"12px 14px",background:overloaded?"rgba(239,68,68,.05)":T.surfaceHi,borderRadius:10,border:`1px solid ${overloaded?"rgba(239,68,68,.2)":T.border}`}}>
          <Av initials={m.avatar} color={d?.color||"#FF6B35"} size={38} ring/>
          <div style={{width:140}}>
            <div style={{fontSize:13,fontWeight:700,color:"#fff"}}>{m.name}</div>
            <div style={{fontSize:11,color:d?.color||"#FF6B35",fontWeight:700}}>{m.role}</div>
          </div>
          <div style={{flex:1}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <span style={{fontSize:11,color:T.muted}}>{mt.length} active tasks · {fmtH(estHours)} remaining</span>
              <span style={{fontSize:11,color:overloaded?"#ef4444":"#4CAF50",fontWeight:700}}>{overloaded?"⚠️ Overloaded":"✓ Available"}</span>
            </div>
            <Bar val={load} color={overloaded?"#ef4444":load>70?"#F7931E":"#4CAF50"}/>
          </div>
          <div style={{fontSize:22,fontWeight:800,color:overloaded?"#ef4444":load>70?"#F7931E":"#4CAF50",width:44,textAlign:"right",fontFamily:"'Syne',sans-serif"}}>{load}%</div>
        </div>;
      })}
    </div>
    {/* By dept */}
    <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,marginBottom:14}}>Department Capacity</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:12}}>
        {DEPTS.map(d=>{
          const dt=tasks.filter(t=>t.dept===d.id&&t.status!=="completed");
          const dm=members.filter(m=>m.dept===d.id);
          const cap=dm.length*maxTasks;
          const pct=cap>0?Math.round((dt.length/cap)*100):0;
          return <div key={d.id} style={{background:T.surfaceHi,borderRadius:10,padding:14,border:`1px solid ${T.border}`}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <span style={{fontSize:20}}>{d.icon}</span>
              <div>
                <div style={{fontSize:12,fontWeight:700,color:T.text}}>{d.name}</div>
                <div style={{fontSize:11,color:T.muted}}>{dm.length} members</div>
              </div>
            </div>
            <Bar val={pct} color={pct>90?"#ef4444":pct>70?"#F7931E":d.color}/>
            <div style={{fontSize:11,color:T.muted,marginTop:6}}>{dt.length} tasks · {pct}% capacity</div>
          </div>;
        })}
      </div>
    </div>
  </div>;
}

/* ─── GOALS & OKRs ───────────────────────────────────────────── */
function GoalsView({goals,setGoals,projects,fire}){
  const [showAdd,setShowAdd]=useState(false);
  const [newG,setNewG]=useState({title:"",target:"",unit:"",deadline:"",dept:""});

  const add=()=>{
    if(!newG.title)return;
    setGoals(p=>[...p,{id:Date.now(),...newG,target:parseInt(newG.target)||100,current:0,linked:[]}]);
    setNewG({title:"",target:"",unit:"",deadline:"",dept:""});
    setShowAdd(false);fire("Goal created!");
  };

  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16}}>🎯 Goals & OKRs</div>
      <PrimaryBtn onClick={()=>setShowAdd(true)}>+ New Goal</PrimaryBtn>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16}}>
      {goals.map(g=>{
        const pct=Math.round((g.current/g.target)*100);
        const d=dept(g.dept);
        const col=pct>=80?"#4CAF50":pct>=50?"#F7931E":"#ef4444";
        return <div key={g.id} className="card-hover" style={{background:T.surface,borderRadius:13,padding:20,border:`1px solid ${col}30`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,color:"#fff",flex:1,paddingRight:10}}>{g.title}</div>
            <Ring val={pct} size={52} color={col}/>
          </div>
          {d&&<Pill label={`${d.icon} ${d.name}`} color={d.color}/>}
          <div style={{margin:"12px 0"}}>
            <Bar val={pct} color={col}/>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
              <span style={{fontSize:12,color:T.muted}}>Current: <b style={{color:T.text}}>{g.current} {g.unit}</b></span>
              <span style={{fontSize:12,color:T.muted}}>Target: <b style={{color:T.text}}>{g.target} {g.unit}</b></span>
            </div>
          </div>
          <div style={{fontSize:11,color:T.muted}}>📅 Deadline: {g.deadline}</div>
          {g.linked.length>0&&<div style={{fontSize:11,color:T.muted,marginTop:4}}>🔗 Linked to {g.linked.length} project(s)</div>}
        </div>;
      })}
    </div>
    {showAdd&&<Modal title="New Goal" onClose={()=>setShowAdd(false)}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <Inp label="Goal Title" value={newG.title} onChange={v=>setNewG(p=>({...p,title:v}))} placeholder="e.g. Q3 Revenue Target"/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Target Value" type="number" value={newG.target} onChange={v=>setNewG(p=>({...p,target:v}))} placeholder="e.g. 100"/>
          <Inp label="Unit" value={newG.unit} onChange={v=>setNewG(p=>({...p,unit:v}))} placeholder="e.g. %, ₹L, projects"/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Deadline" type="date" value={newG.deadline} onChange={v=>setNewG(p=>({...p,deadline:v}))}/>
          <Sel label="Department (optional)" value={newG.dept} onChange={v=>setNewG(p=>({...p,dept:v}))}>
            <option value="">All Departments</option>
            {DEPTS.map(d=><option key={d.id} value={d.id}>{d.icon} {d.name}</option>)}
          </Sel>
        </div>
        <PrimaryBtn onClick={add} style={{marginTop:4,padding:12,fontSize:14}}>Create Goal</PrimaryBtn>
      </div>
    </Modal>}
  </div>;
}

/* ─── DEPARTMENTS ────────────────────────────────────────────── */
function Departments({tasks,members,projects}){
  const [sel,setSel]=useState(null);
  const d=sel?dept(sel):null;

  return <div>
    {!sel?<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14}}>
      {DEPTS.map(d=>{
        const dt=tasks.filter(t=>t.dept===d.id);
        const dm=members.filter(m=>m.dept===d.id);
        const done=dt.filter(t=>t.status==="completed").length;
        return <div key={d.id} className="card-hover" onClick={()=>setSel(d.id)} style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${d.color}25`,cursor:"pointer"}} onMouseEnter={e=>e.currentTarget.style.borderColor=d.color} onMouseLeave={e=>e.currentTarget.style.borderColor=`${d.color}25`}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
            <div style={{width:46,height:46,borderRadius:12,background:`${d.color}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>{d.icon}</div>
            <div><div style={{fontSize:14,fontWeight:700,color:"#fff"}}>{d.name}</div><div style={{fontSize:12,color:T.muted}}>{dm.length} members</div></div>
          </div>
          <div style={{display:"flex",gap:14,marginBottom:10}}>
            {[["Tasks",dt.length,d.color],["Active",dt.filter(t=>t.status==="in-progress").length,"#F7931E"],["Done",done,"#4CAF50"]].map(([l,v,c])=><div key={l} style={{textAlign:"center"}}><div style={{fontSize:20,fontWeight:800,color:c}}>{v}</div><div style={{fontSize:10,color:T.muted}}>{l}</div></div>)}
          </div>
          {dt.length>0&&<Bar val={(done/dt.length)*100} color={d.color}/>}
          <div style={{fontSize:12,color:d.color,fontWeight:700,marginTop:10}}>View dept →</div>
        </div>;
      })}
    </div>
    :<div>
      <button onClick={()=>setSel(null)} style={{background:"none",border:"none",color:"#FF6B35",cursor:"pointer",fontSize:13,fontWeight:700,marginBottom:14}}>← Back</button>
      <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:18,padding:18,background:T.surface,borderRadius:13,border:`1px solid ${d.color}30`}}>
        <div style={{width:56,height:56,borderRadius:14,background:`${d.color}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28}}>{d.icon}</div>
        <div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:"#fff"}}>{d.name}</div><div style={{fontSize:13,color:T.muted}}>{members.filter(m=>m.dept===sel).length} members · {tasks.filter(t=>t.dept===sel).length} tasks</div></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
          <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>Team</div>
          {members.filter(m=>m.dept===sel).map(m=>{
            const mt=tasks.filter(t=>t.assignee===m.id);
            return <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:`1px solid ${T.border}`}}>
              <Av initials={m.avatar} color={d.color} size={36}/>
              <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:"#fff"}}>{m.name}</div><div style={{fontSize:11,color:d.color,fontWeight:700}}>{m.role}</div></div>
              <div style={{fontSize:12,color:T.muted}}>{mt.length} tasks</div>
            </div>;
          })}
        </div>
        <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
          <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>Tasks</div>
          {tasks.filter(t=>t.dept===sel).map(t=><div key={t.id} style={{padding:"9px 0",borderBottom:`1px solid ${T.border}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:13,fontWeight:600,color:T.text}}>{t.title}</span><Badge status={t.status}/></div>
            <div style={{fontSize:11,color:T.muted,marginTop:3}}>Due: {t.deadline} · {fmtH(t.timeLogged)} logged</div>
          </div>)}
        </div>
      </div>
    </div>}
  </div>;
}

/* ─── TEAM ───────────────────────────────────────────────────── */
function TeamView({members,tasks}){
  const roles=["Owner","Director","Team Lead","Deputy Lead","Member"];
  return <div style={{display:"flex",flexDirection:"column",gap:22}}>
    {roles.map(role=>{
      const group=members.filter(m=>m.role===role);
      if(!group.length)return null;
      return <div key={role}>
        <div style={{fontSize:11,color:T.muted,fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",marginBottom:12}}>{role} · {group.length}</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:12}}>
          {group.map(m=>{
            const d=dept(m.dept);
            const mt=tasks.filter(t=>t.assignee===m.id);
            const active=mt.filter(t=>["todo","in-progress"].includes(t.status)).length;
            const done=mt.filter(t=>t.status==="completed").length;
            return <div key={m.id} className="card-hover" style={{background:T.surface,borderRadius:12,padding:16,border:`1px solid ${T.border}`}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                <Av initials={m.avatar} color={d?.color||"#FF6B35"} size={40} ring/>
                <div><div style={{fontSize:13,fontWeight:700,color:"#fff"}}>{m.name}</div><div style={{fontSize:11,color:d?.color||"#FF6B35",fontWeight:700}}>{m.role}</div></div>
              </div>
              {d&&<Pill label={`${d.icon} ${d.name}`} color={d.color}/>}
              <div style={{display:"flex",gap:12,marginTop:10,fontSize:12,color:T.muted}}>
                <span>📋 {active} active</span><span style={{color:"#4CAF50"}}>✅ {done} done</span>
              </div>
              <div style={{fontSize:11,color:T.muted,marginTop:6}}>✉️ {m.email}</div>
            </div>;
          })}
        </div>
      </div>;
    })}
  </div>;
}

/* ─── APPROVALS ──────────────────────────────────────────────── */
function Approvals({tasks,setTasks,members,projects,fire}){
  const queue=tasks.filter(t=>t.status==="review");
  const approve=id=>{setTasks(p=>p.map(t=>t.id===id?{...t,status:"approved"}:t));fire("Task approved ✓");};
  const reject=id=>{setTasks(p=>p.map(t=>t.id===id?{...t,status:"in-progress"}:t));fire("Sent back for revision","warn");};

  return <div>
    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16}}>Approval Queue</div>
      <div style={{padding:"3px 12px",background:"rgba(255,107,53,.15)",color:"#FF6B35",borderRadius:20,fontSize:13,fontWeight:800}}>{queue.length}</div>
    </div>
    {queue.length===0?<div style={{textAlign:"center",padding:60,color:T.muted}}><div style={{fontSize:40,marginBottom:10}}>✅</div><div style={{fontSize:16,fontWeight:700}}>All caught up!</div></div>
    :<div style={{display:"flex",flexDirection:"column",gap:12}}>
      {queue.map(t=>{
        const d=dept(t.dept);
        const m=mem(t.assignee,members);
        const p=projects.find(pr=>pr.id===t.project);
        return <div key={t.id} className="card-hover" style={{background:T.surface,borderRadius:13,padding:18,border:"1px solid rgba(33,150,243,.2)",display:"flex",alignItems:"center",gap:16}}>
          <div style={{width:46,height:46,borderRadius:12,background:`${d?.color}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{d?.icon}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:14,fontWeight:700,color:"#fff",marginBottom:5}}>{t.title}</div>
            <div style={{fontSize:12,color:T.muted,display:"flex",gap:14,flexWrap:"wrap"}}>
              <span>📁 {p?.name}</span><span style={{color:d?.color}}>· {d?.name}</span><span>· {m?.name}</span><span>· Due {t.deadline}</span>
            </div>
            {t.comments.length>0&&<div style={{fontSize:12,color:T.dim,marginTop:4}}>Last: "{t.comments[t.comments.length-1].text}"</div>}
          </div>
          <PriDot priority={t.priority}/>
          <div style={{display:"flex",gap:8}}>
            <button onClick={()=>reject(t.id)} style={{padding:"8px 16px",borderRadius:8,border:"1px solid rgba(239,68,68,.4)",background:"rgba(239,68,68,.1)",color:"#ef4444",fontWeight:700,fontSize:13,cursor:"pointer"}}>↩ Revise</button>
            <PrimaryBtn onClick={()=>approve(t.id)} style={{padding:"8px 16px",background:"linear-gradient(135deg,#4CAF50,#66BB6A)"}}>✓ Approve</PrimaryBtn>
          </div>
        </div>;
      })}
    </div>}
  </div>;
}

/* ─── TIME TRACKING ──────────────────────────────────────────── */
function TimeTracking({tasks,setTasks,members,projects,fire}){
  const totalLogged=tasks.reduce((a,t)=>a+t.timeLogged,0);
  const totalEst=tasks.reduce((a,t)=>a+t.timeEstimate,0);
  const byMember=members.map(m=>({...m,logged:tasks.filter(t=>t.assignee===m.id).reduce((a,t)=>a+t.timeLogged,0),est:tasks.filter(t=>t.assignee===m.id).reduce((a,t)=>a+t.timeEstimate,0)})).filter(m=>m.logged>0).sort((a,b)=>b.logged-a.logged);
  const byDept=DEPTS.map(d=>({...d,logged:tasks.filter(t=>t.dept===d.id).reduce((a,t)=>a+t.timeLogged,0)})).filter(d=>d.logged>0).sort((a,b)=>b.logged-a.logged);

  return <div style={{display:"flex",flexDirection:"column",gap:16}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
      {[
        {l:"Total Logged",v:fmtH(totalLogged),col:"#FF6B35"},
        {l:"Total Estimated",v:fmtH(totalEst),col:"#2196F3"},
        {l:"Utilisation",v:`${totalEst>0?Math.round((totalLogged/totalEst)*100):0}%`,col:"#4CAF50"},
      ].map((s,i)=><div key={i} style={{background:T.surface,borderRadius:12,padding:18,border:`1px solid ${s.col}22`,textAlign:"center"}}>
        <div style={{fontSize:11,color:T.muted,fontWeight:700,marginBottom:4,textTransform:"uppercase"}}>{s.l}</div>
        <div style={{fontSize:28,fontWeight:800,color:s.col,fontFamily:"'Syne',sans-serif"}}>{s.v}</div>
      </div>)}
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>By Team Member</div>
        {byMember.map(m=>{
          const d=dept(m.dept);
          return <div key={m.id} style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <Av initials={m.avatar} color={d?.color||"#FF6B35"} size={34}/>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:13,fontWeight:600,color:T.text}}>{m.name}</span><span style={{fontSize:12,color:"#FF6B35",fontWeight:700}}>{fmtH(m.logged)}</span></div>
              <Bar val={m.est>0?(m.logged/m.est)*100:0} color={d?.color||"#FF6B35"}/>
            </div>
          </div>;
        })}
      </div>
      <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>By Department</div>
        {byDept.map(d=>{
          const max=byDept[0].logged;
          return <div key={d.id} style={{marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:13,color:T.text}}>{d.icon} {d.name}</span><span style={{fontSize:12,color:d.color,fontWeight:700}}>{fmtH(d.logged)}</span></div>
            <Bar val={(d.logged/max)*100} color={d.color}/>
          </div>;
        })}
      </div>
    </div>

    {/* Per-task log */}
    <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>Task Time Log</div>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{borderBottom:`1px solid ${T.border}`}}>
          {["Task","Department","Assigned To","Logged","Estimate","Utilisation"].map(h=><th key={h} style={{padding:"9px 12px",textAlign:"left",fontSize:11,color:T.muted,fontWeight:700,textTransform:"uppercase"}}>{h}</th>)}
        </tr></thead>
        <tbody>
          {tasks.filter(t=>t.timeLogged>0).map(t=>{
            const d=dept(t.dept);
            const m=mem(t.assignee,INIT_MEMBERS);
            const pct=t.timeEstimate>0?Math.min(200,Math.round((t.timeLogged/t.timeEstimate)*100)):0;
            return <tr key={t.id} className="row-hover" style={{borderBottom:`1px solid ${T.border}`}}>
              <td style={{padding:"10px 12px",fontSize:13,fontWeight:600,color:T.text,maxWidth:200,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.title}</td>
              <td style={{padding:"10px 12px"}}><Pill label={`${d?.icon} ${d?.name.split(" ")[0]}`} color={d?.color||"#666"}/></td>
              <td style={{padding:"10px 12px",fontSize:12,color:T.dim}}>{m?.name}</td>
              <td style={{padding:"10px 12px",fontSize:13,color:"#FF6B35",fontWeight:700}}>{fmtH(t.timeLogged)}</td>
              <td style={{padding:"10px 12px",fontSize:13,color:T.muted}}>{fmtH(t.timeEstimate)}</td>
              <td style={{padding:"10px 12px",width:120}}><div style={{display:"flex",alignItems:"center",gap:8}}><Bar val={Math.min(pct,100)} color={pct>100?"#ef4444":"#4CAF50"}/><span style={{fontSize:11,fontWeight:700,color:pct>100?"#ef4444":"#4CAF50",flexShrink:0}}>{pct}%</span></div></td>
            </tr>;
          })}
        </tbody>
      </table>
    </div>
  </div>;
}

/* ─── CLIENT PORTAL ──────────────────────────────────────────── */
function ClientPortal({projects,tasks}){
  const [selClient,setSelClient]=useState(null);
  const clients=[...new Set(projects.map(p=>p.client))];
  const clientProjs=selClient?projects.filter(p=>p.client===selClient):[];

  return <div>
    <div style={{background:"linear-gradient(135deg,rgba(255,107,53,.1),rgba(247,147,30,.05))",borderRadius:13,padding:20,marginBottom:18,border:"1px solid rgba(255,107,53,.2)"}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:16,color:"#fff",marginBottom:4}}>🌐 Client Portal Preview</div>
      <div style={{fontSize:13,color:T.dim}}>This is what clients will see — limited view with no internal data, pricing, or team details.</div>
    </div>

    {!selClient?<div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>Select a Client</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:12}}>
        {clients.map(c=>{
          const cp=projects.filter(p=>p.client===c);
          const active=cp.filter(p=>p.status==="active").length;
          return <div key={c} className="card-hover" onClick={()=>setSelClient(c)} style={{background:T.surface,borderRadius:12,padding:18,border:`1px solid ${T.border}`,cursor:"pointer",textAlign:"center"}}>
            <div style={{width:52,height:52,borderRadius:"50%",background:"linear-gradient(135deg,#FF6B35,#F7931E)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,margin:"0 auto 12px",fontWeight:800,color:"#fff"}}>{c.split(" ").map(w=>w[0]).join("").slice(0,2)}</div>
            <div style={{fontSize:14,fontWeight:700,color:"#fff",marginBottom:4}}>{c}</div>
            <div style={{fontSize:12,color:T.muted}}>{cp.length} projects · {active} active</div>
          </div>;
        })}
      </div>
    </div>
    :<div>
      <button onClick={()=>setSelClient(null)} style={{background:"none",border:"none",color:"#FF6B35",cursor:"pointer",fontSize:13,fontWeight:700,marginBottom:14}}>← All Clients</button>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:"#fff",marginBottom:16}}>{selClient} — Projects</div>
      {clientProjs.map(p=>{
        const ptasks=tasks.filter(t=>t.project===p.id);
        const done=ptasks.filter(t=>t.status==="completed").length;
        return <div key={p.id} style={{background:T.surface,borderRadius:13,padding:20,marginBottom:14,border:`1px solid ${T.border}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div><div style={{fontSize:15,fontWeight:700,color:"#fff"}}>{p.name}</div><div style={{fontSize:12,color:T.muted,marginTop:3}}>Started: {p.startDate} · Due: {p.deadline}</div></div>
            <Badge status={p.status}/>
          </div>
          <div style={{display:"flex",gap:16,marginBottom:14}}>
            {[["Progress",`${p.progress}%`,"#FF6B35"],["Tasks Done",`${done}/${ptasks.length}`,"#4CAF50"],["Milestones",`${p.milestones.filter(m=>m.done).length}/${p.milestones.length}`,"#2196F3"]].map(([l,v,c])=>(
              <div key={l} style={{background:T.surfaceHi,borderRadius:8,padding:"10px 16px",flex:1,textAlign:"center"}}>
                <div style={{fontSize:11,color:T.muted,marginBottom:3}}>{l}</div>
                <div style={{fontSize:18,fontWeight:800,color:c}}>{v}</div>
              </div>
            ))}
          </div>
          <Bar val={p.progress} color="linear-gradient(90deg,#FF6B35,#F7931E)"/>
          <div style={{marginTop:14}}>
            <div style={{fontSize:12,color:T.muted,fontWeight:700,marginBottom:8}}>MILESTONES</div>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              {p.milestones.map(m=><div key={m.id} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:8,background:m.done?"rgba(76,175,80,.1)":"rgba(255,255,255,.04)",border:`1px solid ${m.done?"#4CAF5040":T.border}`}}>
                <span style={{color:m.done?"#4CAF50":T.muted}}>{m.done?"✓":"○"}</span>
                <span style={{fontSize:12,color:m.done?T.text:T.muted}}>{m.title}</span>
              </div>)}
            </div>
          </div>
          <div style={{marginTop:12,padding:"10px 14px",background:"rgba(255,107,53,.05)",borderRadius:8,border:"1px solid rgba(255,107,53,.15)"}}>
            <div style={{fontSize:12,color:"#FF6B35",fontWeight:700}}>🎯 Project Goal</div>
            <div style={{fontSize:13,color:T.dim,marginTop:3}}>{p.goal}</div>
          </div>
        </div>;
      })}
    </div>}
  </div>;
}

/* ─── AUTOMATIONS ────────────────────────────────────────────── */
function AutomationsView({automations,setAutomations,fire}){
  const toggle=id=>{setAutomations(p=>p.map(a=>a.id===id?{...a,active:!a.active}:a));fire("Automation updated!");};

  return <div>
    <div style={{background:"rgba(156,39,176,.05)",borderRadius:13,padding:16,marginBottom:18,border:"1px solid rgba(156,39,176,.2)"}}>
      <div style={{fontWeight:700,color:"#fff",marginBottom:4}}>⚙️ Workflow Automations</div>
      <div style={{fontSize:13,color:T.dim}}>Set up rules that run automatically — no manual work needed. When X happens → do Y.</div>
    </div>
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      {automations.map(a=>(
        <div key={a.id} className="card-hover" style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${a.active?"rgba(76,175,80,.25)":T.border}`,display:"flex",alignItems:"center",gap:16}}>
          <div style={{width:44,height:44,borderRadius:12,background:a.active?"rgba(76,175,80,.1)":"rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>⚙️</div>
          <div style={{flex:1}}>
            <div style={{fontSize:14,fontWeight:700,color:"#fff",marginBottom:5}}>{a.name}</div>
            <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
              <span style={{fontSize:12,background:"rgba(33,150,243,.1)",color:"#2196F3",padding:"3px 10px",borderRadius:8,fontWeight:700}}>WHEN: {a.trigger}</span>
              <span style={{color:T.muted}}>→</span>
              <span style={{fontSize:12,background:"rgba(76,175,80,.1)",color:"#4CAF50",padding:"3px 10px",borderRadius:8,fontWeight:700}}>THEN: {a.action}</span>
            </div>
            <div style={{fontSize:11,color:T.muted,marginTop:5}}>Ran {a.runs} times</div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{fontSize:12,color:a.active?"#4CAF50":"#ef4444",fontWeight:700}}>{a.active?"● Active":"○ Off"}</div>
            <div onClick={()=>toggle(a.id)} style={{width:46,height:26,borderRadius:13,background:a.active?"#4CAF50":"rgba(255,255,255,.1)",cursor:"pointer",position:"relative",transition:"background .3s",flexShrink:0}}>
              <div style={{position:"absolute",top:3,left:a.active?22:3,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left .3s"}}/>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div style={{marginTop:16,padding:16,background:T.surface,borderRadius:12,border:`1px dashed ${T.border}`,textAlign:"center",cursor:"pointer",color:T.muted,fontSize:13,fontWeight:700}}>
      + Add New Automation Rule
    </div>
  </div>;
}

/* ─── REPORTS ────────────────────────────────────────────────── */
function Reports({tasks,projects,members,goals}){
  const total=tasks.length;
  const byStatus=Object.entries(STATUS).map(([k,v])=>({...v,key:k,count:tasks.filter(t=>t.status===k).length}));
  const byDept=DEPTS.map(d=>({...d,count:tasks.filter(t=>t.dept===d.id).length,done:tasks.filter(t=>t.dept===d.id&&t.status==="completed").length,logged:tasks.filter(t=>t.dept===d.id).reduce((a,t)=>a+t.timeLogged,0)})).filter(d=>d.count>0).sort((a,b)=>b.count-a.count);
  const topMembers=members.map(m=>({...m,total:tasks.filter(t=>t.assignee===m.id).length,done:tasks.filter(t=>t.assignee===m.id&&t.status==="completed").length,logged:tasks.filter(t=>t.assignee===m.id).reduce((a,t)=>a+t.timeLogged,0)})).filter(m=>m.total>0).sort((a,b)=>b.done-a.done).slice(0,8);
  const totalBudget=projects.reduce((a,p)=>a+p.budget,0);
  const totalSpent=projects.reduce((a,p)=>a+p.spent,0);

  return <div style={{display:"flex",flexDirection:"column",gap:18}}>
    {/* Status pills */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10}}>
      {byStatus.map(s=><div key={s.key} style={{background:T.surface,borderRadius:11,padding:"14px 12px",border:`1px solid ${s.color}20`,textAlign:"center"}}>
        <div style={{fontSize:24,fontWeight:800,color:s.color,fontFamily:"'Syne',sans-serif"}}>{s.count}</div>
        <div style={{fontSize:10,color:T.muted,fontWeight:700,marginTop:3}}>{s.label}</div>
      </div>)}
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      {/* Dept breakdown */}
      <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>Tasks by Department</div>
        {byDept.map(d=>{
          const pct=d.count>0?Math.round((d.done/d.count)*100):0;
          return <div key={d.id} style={{marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontSize:13,color:T.text}}>{d.icon} {d.name}</span>
              <span style={{fontSize:12,color:d.color,fontWeight:700}}>{d.done}/{d.count} · {fmtH(d.logged)}</span>
            </div>
            <Bar val={pct} color={d.color} h={7}/>
          </div>;
        })}
      </div>

      {/* Top performers */}
      <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>Team Performance</div>
        {topMembers.map((m,i)=>{
          const d=dept(m.dept);
          const pct=m.total>0?Math.round((m.done/m.total)*100):0;
          return <div key={m.id} style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <div style={{fontSize:14,fontWeight:800,color:i<3?"#FF6B35":T.muted,width:22,textAlign:"right"}}>#{i+1}</div>
            <Av initials={m.avatar} color={d?.color||"#FF6B35"} size={34}/>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><span style={{fontSize:13,fontWeight:700,color:T.text}}>{m.name}</span><span style={{fontSize:12,fontWeight:800,color:"#FF6B35"}}>{pct}%</span></div>
              <Bar val={pct} color={d?.color||"#FF6B35"} h={4}/>
              <div style={{fontSize:11,color:T.muted,marginTop:2}}>{m.done}/{m.total} tasks · {fmtH(m.logged)} logged</div>
            </div>
          </div>;
        })}
      </div>
    </div>

    {/* Budget overview */}
    <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>💰 Budget Overview</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:12,marginBottom:16}}>
        {[["Total Budget",`₹${(totalBudget/100000).toFixed(1)}L`,"#4CAF50"],["Total Spent",`₹${(totalSpent/100000).toFixed(1)}L`,"#F7931E"],["Remaining",`₹${((totalBudget-totalSpent)/100000).toFixed(1)}L`,"#2196F3"],["Overall %",`${Math.round(totalSpent/totalBudget*100)}%`,totalSpent/totalBudget>.9?"#ef4444":"#4CAF50"]].map(([l,v,c])=>(
          <div key={l} style={{background:T.surfaceHi,borderRadius:9,padding:14,textAlign:"center"}}>
            <div style={{fontSize:10,color:T.muted,fontWeight:700,marginBottom:3}}>{l}</div>
            <div style={{fontSize:22,fontWeight:800,color:c,fontFamily:"'Syne',sans-serif"}}>{v}</div>
          </div>
        ))}
      </div>
      {projects.map(p=>{
        const pct=p.budget>0?Math.round((p.spent/p.budget)*100):0;
        return <div key={p.id} style={{marginBottom:10}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
            <span style={{fontSize:13,color:T.text,fontWeight:600}}>{p.name}</span>
            <span style={{fontSize:12,color:pct>90?"#ef4444":"#4CAF50",fontWeight:700}}>₹{(p.spent/1000).toFixed(0)}K / ₹{(p.budget/1000).toFixed(0)}K ({pct}%)</span>
          </div>
          <Bar val={pct} color={pct>90?"#ef4444":pct>70?"#F7931E":"#4CAF50"}/>
        </div>;
      })}
    </div>

    {/* Goals summary */}
    <div style={{background:T.surface,borderRadius:13,padding:18,border:`1px solid ${T.border}`}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14}}>🎯 Goals Progress</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12}}>
        {goals.map(g=>{
          const pct=Math.round((g.current/g.target)*100);
          const col=pct>=80?"#4CAF50":pct>=50?"#F7931E":"#ef4444";
          return <div key={g.id} style={{background:T.surfaceHi,borderRadius:10,padding:14,border:`1px solid ${col}20`}}>
            <div style={{fontSize:13,fontWeight:700,color:T.text,marginBottom:8}}>{g.title}</div>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <Ring val={pct} size={48} color={col}/>
              <div>
                <div style={{fontSize:13,color:T.text,fontWeight:700}}>{g.current}/{g.target} {g.unit}</div>
                <div style={{fontSize:11,color:T.muted}}>{g.deadline}</div>
              </div>
            </div>
          </div>;
        })}
      </div>
    </div>
  </div>;
}
