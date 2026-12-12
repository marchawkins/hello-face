import Poco from "commodetto/Poco";

let render = new Poco(screen);

const timeFont = new render.Font("Bitham-Bold", 42);
const dateFont = new render.Font("Gothic-Bold", 24);
const black = render.makeColor(0, 0, 0);
const white = render.makeColor(255, 255, 255);

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
	"Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const GAP = 4;

function draw() {
	const now = new Date;

	let hours = now.getHours() % 12;
	if (hours === 0) hours = 12;
	const minutes = String(now.getMinutes()).padStart(2, "0");
	const time = `${hours}:${minutes}`;
	const date = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`;

	render.begin();
	render.fillRectangle(white, 0, 0, render.width, render.height);

	// Center the time + date block vertically as a unit.
	const blockHeight = timeFont.height + GAP + dateFont.height;
	const top = (render.height - blockHeight) / 2;

	render.drawText(time, timeFont, black,
		(render.width - render.getTextWidth(time, timeFont)) / 2, top);
	render.drawText(date, dateFont, black,
		(render.width - render.getTextWidth(date, dateFont)) / 2,
		top + timeFont.height + GAP);

	render.end();
}

watch.addEventListener("minutechange", draw);
