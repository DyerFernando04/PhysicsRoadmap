export function ProgressBar({value,label='Progress'}:{value:number;label?:string}) {
  const v=Math.max(0,Math.min(100,value));
  return <div className="progress-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}><div style={{width:`${v}%`}} /></div>;
}
