export default function NotFound() {
  return (
    <main style={{minHeight:"100vh",padding:"34px",display:"grid",placeItems:"center",background:"#f2f0eb",color:"#171715",fontFamily:"Helvetica Neue,Arial,sans-serif"}}>
      <div style={{textAlign:"center"}}>
        <img src="/lume-mark.webp" alt="LUME STUDIO" style={{width:48,marginBottom:28}} />
        <p style={{fontSize:10,letterSpacing:".12em",textTransform:"uppercase",color:"#77746d"}}>404 / Page not found</p>
        <h1 style={{fontSize:"clamp(56px,10vw,140px)",lineHeight:.85,fontWeight:400,letterSpacing:"-.07em",margin:"25px 0 40px"}}>Nothing<br /><i style={{fontFamily:"Georgia,serif"}}>here.</i></h1>
        <a href="/" style={{fontSize:10,letterSpacing:".1em",textTransform:"uppercase",borderBottom:"1px solid #171715",paddingBottom:6}}>Return home ↗</a>
      </div>
    </main>
  );
}