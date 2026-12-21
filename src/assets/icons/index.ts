import arrowDown from "./arrow-down.svg";
import arrowRight from "./arrow-right.svg";
import audio from "./audio.svg";
import calendar from "./calendar.svg";
import chart from "./chart.svg";
import chat from "./chat.svg";
import check from "./check.svg";
import chevronDown from "./chevron-down.svg";
import chevronLeft from "./chevron-left.svg";
import chevronRight from "./chevron-right.svg";
import clock from "./clock.svg";
import close from "./close.svg";
import contrast from "./contrast.svg";
import document from "./document.svg";
import download from "./download.svg";
import education from "./education.svg";
import email from "./email.svg";
import facebook from "./facebook.svg";
import form from "./form.svg";
import group from "./group.svg";
import growth from "./growth.svg";
import idea from "./idea.svg";
import info from "./info.svg";
import instagram from "./instagram.svg";
import keyboard from "./keyboard.svg";
import link from "./link.svg";
import location from "./location.svg";
import lock from "./lock.svg";
import menu from "./menu.svg";
import pause from "./pause.svg";
import person from "./person.svg";
import phone from "./phone.svg";
import play from "./play.svg";
import registration from "./registration.svg";
import search from "./search.svg";
import send from "./send.svg";
import shareFacebook from "./share-facebook.svg";
import shareWhatsapp from "./share-whatsapp.svg";
import signLanguage from "./sign-language.svg";
import star from "./star.svg";
import textSize from "./text-size.svg";
import touch from "./touch.svg";
import view from "./view.svg";
import work from "./work.svg";

// One entry per file in this folder. Add the file, import it, add its name here.
export const icons = {
	"arrow-down": arrowDown,
	"arrow-right": arrowRight,
	audio,
	calendar,
	chart,
	chat,
	check,
	"chevron-down": chevronDown,
	"chevron-left": chevronLeft,
	"chevron-right": chevronRight,
	clock,
	close,
	contrast,
	document,
	download,
	education,
	email,
	facebook,
	form,
	group,
	growth,
	idea,
	info,
	instagram,
	keyboard,
	link,
	location,
	lock,
	menu,
	pause,
	person,
	phone,
	play,
	registration,
	search,
	send,
	"share-facebook": shareFacebook,
	"share-whatsapp": shareWhatsapp,
	"sign-language": signLanguage,
	star,
	"text-size": textSize,
	touch,
	view,
	work,
};

export type IconName = keyof typeof icons;
