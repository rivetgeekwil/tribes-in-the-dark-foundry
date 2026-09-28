function createPortraitElement(src, isVideo) {
  const element = isVideo ? document.createElement("video") : document.createElement("img");
  element.src = src;
  element.width = 36;
  element.height = 36;
  element.autoplay = false;
  element.controls = false;
  element.muted = true;
  element.classList.add("portrait");
  return element;
}

function isWebm(file) {
  return /(?:\.([^.]+))?$/.exec(file)?.[1] === "webm";
}

export function preprocessChatMessage(messageData) {
  let portraitSource;
  if (messageData.speaker?.actor) {
    const actor = game.actors.get(messageData.speaker.actor);
    portraitSource = actor?.img;
  }
  if (!portraitSource) portraitSource = game.user.avatar;
  messageData.updateSource({ flags: { titd: { portrait: portraitSource } } });
}

export function renderChatMessage(message, html) {
  const portraitSource = message.flags?.titd?.portrait;
  if (!portraitSource) return;

  const portraitElement = createPortraitElement(portraitSource, isWebm(portraitSource));
  const headerElement = html.querySelector(".message-header");
  if (headerElement) {
    headerElement.prepend(portraitElement);
    headerElement.style.paddingBottom = "3px";
  }
  const senderElement = html.querySelector(".message-sender");
  if (senderElement) senderElement.style.alignSelf = "center";
}
