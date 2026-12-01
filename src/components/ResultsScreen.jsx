import parse from 'html-react-parser';

const markup = String.raw`<section class="screen themed" id="results" aria-label="Results">
  <div class="title" style="top:22px;font-size:50px" id="resTitle">🎉 Great match!</div>
  <div class="sub" style="top:92px;font-weight:700;font-size:21px" id="resSub"></div>
  <div class="rrows" id="resRows"></div>
  <div class="tbl rtbl" id="resTbl"></div>
  <div class="rbottom">
    <button class="btn" data-act="again"><span><i class="ic">🔁</i>Play again</span></button>
    <button class="btn" data-act="another"><span><i class="ic">🎮</i>Pick another</span></button>
    <button class="btn cyan" data-act="to-home"><span><i class="ic">🏠</i>Home</span></button>
  </div>
</section>`;

export default function ResultsScreen() {
  return <>{parse(markup)}</>;
}
