import { minimalLightTemplate } from "./minimal-light";

export const darkProTemplate = minimalLightTemplate
  .replace("--bg:#fff", "--bg:#0f0f0f")
  .replace("--bg-secondary:#f9fafb", "--bg-secondary:#161616")
  .replace("--text-primary:#111827", "--text-primary:#f9fafb")
  .replace("--text-secondary:#374151", "--text-secondary:#d1d5db")
  .replace("--text-muted:#6b7280", "--text-muted:#9ca3af")
  .replace("--border:#e5e7eb", "--border:rgba(255,255,255,.08)")
  .replace("background:rgba(255,255,255,.9)", "background:rgba(15,15,15,.85)")
  .replace("</style>", ".progress{position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,var(--accent),color-mix(in srgb,var(--accent),transparent 50%));z-index:220;width:0}.project{background:var(--bg-secondary)}body{cursor:default}.hero{position:relative}.hero::before{content:\"\";position:absolute;inset:0;background:radial-gradient(circle at 20% 30%,var(--accent-light),transparent 22%);pointer-events:none}</style>")
  .replace("<body>", "<body><div class=\"progress\" id=\"progress\"></div>")
  .replace("const nav=document.getElementById('navbar'),topBtn=document.getElementById('top');addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>50);topBtn.classList.toggle('show',scrollY>300)});", "const nav=document.getElementById('navbar'),topBtn=document.getElementById('top'),progress=document.getElementById('progress');addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>50);topBtn.classList.toggle('show',scrollY>300);progress.style.width=(scrollY/(document.body.scrollHeight-innerHeight))*100+'%'});");
