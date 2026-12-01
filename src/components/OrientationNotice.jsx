import parse from 'html-react-parser';

const markup = String.raw`<div id="rot" hidden><div class="ph">📱</div><div>Turn your device sideways to play kh-mini</div><button id="rotOk">Play anyway</button></div>`;

export default function OrientationNotice() {
  return <>{parse(markup)}</>;
}
