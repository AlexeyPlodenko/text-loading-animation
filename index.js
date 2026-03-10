export default function TextLoadingAnimation($container, delay = 250, frames = ['/', '-', '\\', '|'], frame = 0, style = 'font-family: monospace;') {
    let interval;

    function nextFrame() {
        frame = frame >= frames.length - 1 ? 0 : frame + 1;
        $container.innerHTML = frames[frame];
    }
    nextFrame();

    $container.style.cssText += style;

    this.stop = function() {
        clearInterval(interval);
    };
    this.start = function() {
        interval = setInterval(nextFrame, delay);
    };

    this.start();

    return this;
}
