import parse from 'html-react-parser';

const markup = String.raw`<div id="settings" role="dialog" aria-label="Settings">
  <h3>Settings</h3>
  <label for="vol">🎵 Music</label>
  <input type="range" id="vol" min="0" max="100" value="50">
  <div class="row2"><label id="sfxLbl">🔊 Sound effects</label><button class="switch" id="sfx" role="switch" aria-checked="true" aria-labelledby="sfxLbl"></button></div>
</div>
<div id="toast" role="status"></div>`;

export default function SharedOverlays() {
  return <>{parse(markup)}</>;
}
