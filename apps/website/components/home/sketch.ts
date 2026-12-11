// @ts-nocheck
/*
  shortcut: an untyped port of the canvas design's drawing code (direction B),
  kept as-is so the sketches match the approved design; type it if it grows.
  Each module's "pencil sketch" is drawn from a fixed seed, so it is the same
  on every render.
*/
/* Sketches are drawn in the screenshots' own pixels: every shot is W x H. */
export const W=1917,H=993;
export const EASE="cubic-bezier(.16,1,.3,1)";function rng(seed){return()=>{seed|=0;seed=seed+1831565813|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}export function sketch(seed,k,draw){const r=rng(seed),j=(a)=>(r()-0.5)*a,f=Math.round;const P=[],Q=[],SC=[],B=[],HT=[],labels=[];const seg=(arr,x1,y1,x2,y2,amp)=>{const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len,n=Math.max(2,f(len/70));let s="M"+f(x1-dx/len*3+j(2))+" "+f(y1-dy/len*3+j(2));for(let i=1;i<=n;i++){const t=i/n,o=j(amp);s+="L"+f(x1+dx*t+nx*o)+" "+f(y1+dy*t+ny*o)}arr.push(s)};const d={L:(a,b,c,e)=>{a*=k;b*=k;c*=k;e*=k;seg(P,a,b,c,e,3);seg(Q,a+j(3),b+j(3),c+j(3),e+j(3),4)},R:(x,y,w,h)=>{d.L(x,y,x+w,y);d.L(x+w,y,x+w,y+h);d.L(x+w,y+h,x,y+h);d.L(x,y+h,x,y)},S:(x,y,w)=>{x*=k;y*=k;w*=k;const ph=r()*6;let s="M"+f(x)+" "+f(y);for(let t=6;t<=w;t+=6)s+="L"+f(x+t)+" "+f(y+Math.sin(t/5+ph)*3.5+j(1.5));SC.push(s)},H:(x,y,w,h,st)=>{x*=k;y*=k;w*=k;h*=k;st=st||11;for(let t=-h;t<w;t+=st){const s0=Math.max(0,-t),s1=Math.min(h,w-t);if(s1>s0)HT.push("M"+f(x+t+s0)+" "+f(y+h-s0)+"L"+f(x+t+s1)+" "+f(y+h-s1))}},C:(cx,cy,rad)=>{cx*=k;cy*=k;rad*=k;let s="";for(let i=0;i<=20;i++){const a=i/18*Math.PI*2,q=rad+j(rad*0.1);s+=(i?"L":"M")+f(cx+Math.cos(a)*q)+" "+f(cy+Math.sin(a)*q)}P.push(s)},T:(x,y,sz,t,blue)=>labels.push({t,style:`left:${(x*k/W*100).toFixed(2)}%;top:${(y*k/H*100).toFixed(2)}%;font-size:${(sz*k/W*100).toFixed(2)}cqw;color:${blue?"#2F55D4":"#3F4148"};transform:translateY(-80%)${blue?" rotate(-1.5deg)":""}`}),A:(x1,y1,x2,y2,bend)=>{x1*=k;y1*=k;x2*=k;y2*=k;const mx=(x1+x2)/2+bend,my=(y1+y2)/2-Math.abs(bend),an=Math.atan2(y2-my,x2-mx);B.push(`M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`);B.push(`M${f(x2-16*Math.cos(an-0.45))} ${f(y2-16*Math.sin(an-0.45))}L${f(x2)} ${f(y2)}L${f(x2-16*Math.cos(an+0.45))} ${f(y2-16*Math.sin(an+0.45))}`)}};draw(d);return{p1:P.join(""),p2:Q.join(""),scr:SC.join(""),blue:B.join(""),hatch:HT.join(""),labels}}
/* The app's frame: top bar and sidebar. rows are [y, kind]: "h" a section
   label, "i" an item; act is the y of the selected item. */
function frame(d, rows, act) {
	d.L(0, 62, W, 62);
	d.T(22, 44, 34, "S/");
	d.R(77, 17, 28, 28);
	d.S(115, 32, 95);
	d.C(1634, 32, 9);
	d.R(1657, 14, 123, 36);
	d.T(1690, 40, 22, "Ask AI");
	d.C(1802, 32, 10);
	d.C(1843, 32, 12);
	d.S(1864, 32, 34);
	d.L(237, 62, 237, H);
	rows.forEach(([y, k], n) => {
		if (k === "h") d.S(20, y, 60 + (n * 17) % 40);
		else {
			d.R(26, y - 9, 18, 18);
			d.S(49, y, 55 + (n * 37) % 70);
		}
	});
	if (act) d.R(10, act - 17, 217, 34);
	d.T(22, 975, 20, "collapse menu");
}
const SHELL = [[94, "h"], [126], [163], [200], [238], [276, "h"], [308], [345], [382], [421, "h"], [453], [490], [528, "h"], [560], [597], [635], [672], [709], [747, "h"], [779], [808, "h"], [840], [878], [915]];
const SHELL_LOW = [[70], [107], [145], [183, "h"], [215], [252], [289], [328, "h"], [359], [397], [435, "h"], [467], [504], [541], [579], [616], [654, "h"], [686], [724, "h"], [756], [807, "h"], [839], [876], [914]];

export const DRAW = {
	cal: (d) => {
		frame(d, SHELL, 163);
		d.R(265, 87, 30, 30);
		d.R(307, 87, 30, 30);
		d.T(352, 116, 44, "December 2026");
		d.R(583, 87, 92, 30);
		d.R(688, 86, 128, 32);
		d.L(752, 88, 752, 116);
		d.T(700, 108, 22, "Month");
		d.T(767, 108, 22, "Week");
		d.R(1434, 84, 460, 36);
		d.S(1472, 102, 380);
		d.T(264, 160, 18, "THIS MONTH");
		[[360, 95], [480, 85], [583, 72], [672, 98], [789, 92], [1768, 125]].forEach(([x, w]) => d.S(x, 155, w));
		const X = 264, CW = 178.7, Y = 215, RH = 104;
		d.R(X, 180, 1251, 555);
		d.L(X, Y, X + 1251, Y);
		["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].forEach((t, c) => d.T(X + 12 + c * CW, 204, 18, t));
		for (let c = 1; c < 7; c++) d.L(X + c * CW, 180, X + c * CW, 735);
		for (let r = 1; r < 5; r++) d.L(X, Y + r * RH, X + 1251, Y + r * RH);
		const quiet = [10, 13, 15, 18, 24, 25, 29, 31];
		for (let r = 0; r < 5; r++)
			for (let c = 0; c < 7; c++) {
				const n = r * 7 + c, x = X + c * CW, y = Y + r * RH;
				if (n < 1 || n > 31) continue;
				d.T(x + 9, y + 30, 24, String(n));
				if (quiet.indexOf(n) > -1) continue;
				for (let m = 0; m < (n % 3) + 1; m++) {
					d.C(x + 13, y + 46 + m * 20, 3);
					d.S(x + 22, y + 46 + m * 20, 50 + ((n * 7 + m * 13) % 30));
				}
			}
		d.H(X, Y, CW, RH, 16);
		d.H(X + 4 * CW, Y + 4 * RH, 3 * CW, RH, 16);
		d.H(X + 4 * CW, Y + RH, CW, RH, 12);
		d.R(1159, 321, 175, 100);
		d.R(1535, 180, 358, 445);
		d.T(1553, 220, 30, "Sat 12 Dec");
		d.S(1553, 234, 260);
		d.R(1553, 256, 322, 38);
		d.H(1553, 256, 322, 38, 8);
		d.R(1553, 302, 322, 38);
		d.T(1648, 330, 22, "+ book on this day");
		[[359, 90], [448, 110], [538, 90]].forEach(([y, w]) => {
			d.S(1553, y, w);
			d.S(1835, y, 40);
		});
		[[398, 388], [488, 478], [578, 568]].forEach(([y, y2]) => {
			d.S(1553, y, 45);
			d.S(1627, y2, 130);
			d.S(1627, y2 + 20, 100);
			d.L(1553, y2 + 40, 1875, y2 + 40);
		});
		d.S(264, 757, 1010);
		d.T(300, 835, 30, "money in, per day", 1);
		d.A(420, 815, 585, 240, -40);
		d.T(1560, 700, 30, "pick a day: what's coming up", 1);
		d.A(1600, 680, 1340, 415, -30);
	},
	bk: (d) => {
		frame(d, SHELL, 238);
		d.R(265, 86, 62, 36);
		d.T(277, 112, 22, "Today");
		d.R(339, 88, 32, 32);
		d.R(377, 88, 32, 32);
		d.T(425, 118, 44, "This week, 7–13 Dec");
		d.S(722, 104, 32);
		d.R(774, 86, 154, 36);
		d.C(791, 104, 10);
		d.C(812, 104, 10);
		d.S(835, 104, 58);
		d.S(348, 141, 300);
		d.S(667, 141, 90);
		d.R(1504, 86, 182, 36);
		d.L(1611, 88, 1611, 120);
		d.T(1538, 112, 22, "Calendar");
		d.T(1645, 112, 22, "List");
		d.R(1695, 86, 36, 36);
		d.R(1741, 82, 153, 44);
		d.H(1741, 82, 153, 44, 8);
		d.R(265, 167, 1628, 42);
		d.R(278, 180, 14, 14);
		d.S(301, 187, 226);
		d.S(1787, 187, 50);
		const X = 318, CW = 225;
		d.R(265, 222, 1628, 771);
		d.L(265, 278, 1893, 278);
		["Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11", "Sat 12", "Sun 13"].forEach((t, i) => {
			d.L(X + i * CW, 222, X + i * CW, H);
			d.T(X + 12 + i * CW, 258, 24, t);
			d.S(X + 150 + i * CW, 249, 60);
		});
		["6", "7", "8", "9", "10", "11", "12", "1", "2", "3", "4", "5", "6", "7", "8"].forEach((t, i) => d.T(288, 286 + i * 48, 16, t));
		d.H(X, 278, 1575, 48, 14);
		d.H(X, 948, 1575, 45, 14);
		d.H(1443, 660, 450, 288, 16);
		const free = [[432, 327, 524], [545, 423, 380], [657, 327, 68], [657, 447, 452], [882, 327, 524], [995, 423, 380], [1107, 327, 620], [1333, 327, 476], [1446, 375, 236], [1558, 375, 68], [1558, 507, 152], [1671, 375, 236]];
		free.forEach(([x, y, h]) => d.R(x, y, 108, h));
		const booked = [[432, 854], [432, 902], [657, 398], [657, 902], [882, 854], [882, 902], [1333, 806], [1558, 446]];
		booked.forEach(([x, y]) => {
			d.R(x, y, 108, 45);
			d.H(x, y, 108, 45, 6);
		});
		d.L(1219, 469, 1441, 469);
		d.R(274, 461, 40, 16);
		d.T(1228, 620, 26, "← free times", 1);
		d.T(1460, 730, 26, "closed: hatched", 1);
	},
	page: (d) => {
		// Drawn in the booking page's own pixels, then scaled up to the frame.
		const s = 1917 / 1734;
		const L = (a, b, c, e) => d.L(a * s, b * s, c * s, e * s),
			R = (x, y, w, h) => d.R(x * s, y * s, w * s, h * s),
			S = (x, y, w) => d.S(x * s, y * s, w * s),
			C = (x, y, r) => d.C(x * s, y * s, r * s),
			Hh = (x, y, w, h, st) => d.H(x * s, y * s, w * s, h * s, st),
			T = (x, y, z, t, b) => d.T(x * s, y * s, z * s, t, b);
		L(0, 61, 1734, 61);
		T(221, 40, 26, "Cedarline Yoga");
		S(375, 29, 32);
		S(433, 29, 58);
		S(524, 29, 32);
		S(1276, 29, 60);
		R(1359, 9, 66, 39);
		Hh(1359, 9, 66, 39, 8);
		S(313, 104, 176);
		T(313, 172, 72, "Book your next session");
		S(313, 202, 1000);
		S(313, 228, 405);
		R(313, 259, 700, 116);
		C(349, 295, 13);
		S(374, 292, 140);
		S(374, 316, 398);
		S(374, 341, 318);
		S(918, 317, 25);
		S(956, 317, 33);
		R(313, 389, 700, 210);
		C(349, 426, 13);
		T(374, 436, 28, "When?");
		S(336, 465, 162);
		S(956, 466, 33);
		L(336, 489, 990, 489);
		S(336, 513, 50);
		S(336, 536, 110);
		S(956, 524, 33);
		S(336, 566, 553);
		R(313, 613, 700, 366);
		C(349, 650, 13);
		T(374, 661, 28, "Your details");
		S(374, 682, 577);
		S(374, 700, 160);
		S(336, 733, 128);
		R(336, 749, 90, 45);
		R(435, 749, 555, 45);
		S(336, 818, 190);
		S(336, 840, 640);
		R(336, 874, 654, 94);
		R(1033, 258, 300, 393);
		Hh(1033, 258, 300, 393, 12);
		S(1055, 289, 100);
		[326, 359, 412].forEach((y) => {
			S(1055, y, 48);
			S(1129, y, 126);
		});
		T(1055, 480, 22, "To pay now");
		T(1255, 480, 40, "$40");
		R(1055, 502, 256, 45);
		[566, 584, 602].forEach((y) => S(1055, y, 230));
		T(1060, 720, 28, "what, when, who: always in view", 1);
		d.A(1260 * s, 700 * s, 1200 * s, 660 * s, -12);
		T(640, 362, 24, "← one step at a time", 1);
	},
	prod: (d) => {
		frame(d, SHELL_LOW, 467);
		d.S(268, 86, 8);
		d.S(283, 86, 52);
		d.T(367, 96, 24, "Studio towel");
		d.R(463, 77, 30, 18);
		d.S(1807, 86, 98);
		d.L(237, 111, W, 111);
		[[264, 36], [324, 62], [411, 72], [507, 112], [644, 100], [768, 46], [838, 44], [907, 32]].forEach(([x, w]) => d.S(x, 133, w));
		d.L(237, 157, W, 157);
		d.L(1109, 157, 1109, H);
		d.R(259, 178, 829, 470);
		d.T(277, 214, 26, "Basics");
		d.S(277, 237, 40);
		d.R(277, 253, 792, 38);
		d.S(277, 306, 272);
		d.S(277, 340, 30);
		d.R(277, 356, 792, 48);
		d.R(368, 364, 690, 32);
		d.S(277, 420, 255);
		d.S(277, 451, 38);
		d.S(681, 451, 58);
		d.R(277, 469, 389, 38);
		d.R(681, 469, 389, 38);
		d.S(277, 527, 245);
		d.S(681, 527, 370);
		d.S(277, 576, 58);
		d.R(277, 594, 792, 36);
		d.R(259, 666, 829, 327);
		d.T(277, 702, 26, "Description");
		d.R(277, 718, 792, 190);
		d.S(290, 737, 180);
		d.R(497, 724, 52, 26);
		d.R(556, 724, 40, 26);
		d.H(556, 724, 40, 26, 6);
		d.S(291, 779, 190);
		d.S(289, 923, 320);
		d.S(815, 923, 240);
		d.R(1131, 178, 768, 150);
		d.T(1149, 214, 26, "Visibility");
		d.R(1149, 229, 731, 36);
		d.C(1164, 246, 4);
		d.S(1176, 246, 22);
		d.R(1149, 274, 731, 36);
		d.H(1149, 274, 731, 36, 10);
		d.R(1131, 346, 768, 157);
		d.T(1149, 382, 26, "Variants");
		d.S(1149, 406, 723);
		d.S(1149, 426, 128);
		d.R(1149, 447, 139, 38);
		d.T(1166, 474, 22, "+ add variants");
		d.R(1131, 521, 768, 252);
		d.T(1149, 557, 26, "Stock");
		d.S(1767, 547, 72);
		d.R(1845, 537, 36, 20);
		d.C(1871, 547, 8);
		[[1149, 62], [1428, 85], [1586, 46], [1815, 65]].forEach(([x, w]) => d.S(x, 579, w));
		[613, 653].forEach((y) => {
			d.S(1149, y, 95);
			d.R(1428, y - 16, 151, 32);
			d.R(1586, y - 16, 151, 32);
			d.S(1870, y, 10);
		});
		d.L(1149, 677, 1880, 677);
		d.S(1149, 696, 80);
		d.S(1428, 696, 18);
		d.R(1149, 719, 731, 36);
		d.S(1162, 737, 550);
		d.T(1180, 860, 30, "stock per location, promised counted", 1);
		d.A(1320, 838, 1500, 765, -20);
	},
	site: (d) => {
		d.L(0, 60, W, 60);
		d.T(20, 42, 24, "‹ Website");
		d.R(120, 8, 128, 44);
		d.S(131, 22, 38);
		d.S(131, 38, 82);
		d.R(1588, 14, 64, 32);
		d.S(1666, 30, 75);
		d.S(1765, 30, 20);
		d.R(1801, 10, 106, 40);
		d.H(1801, 10, 106, 40, 8);
		d.L(63, 60, 63, H);
		[90, 146, 204, 262, 320].forEach((y) => {
			d.C(31, y, 9);
			d.S(12, y + 19, 38);
		});
		d.L(345, 60, 345, H);
		d.T(80, 94, 26, "Pages 4");
		d.R(73, 111, 262, 102);
		d.S(103, 128, 84);
		d.S(115, 158, 58);
		d.S(115, 192, 52);
		d.S(106, 238, 38);
		d.R(72, 256, 264, 30);
		d.H(72, 256, 264, 30, 8);
		d.S(112, 301, 170);
		[[333, 84], [363, 184], [393, 84]].forEach(([y, w]) => d.S(126, y, w));
		[[426, 34], [462, 32], [498, 52]].forEach(([y, w]) => {
			d.S(106, y, w);
			d.S(290, y, 36);
		});
		d.R(73, 525, 262, 98);
		d.S(83, 545, 80);
		d.R(83, 564, 241, 24);
		d.H(180, 564, 96, 24, 6);
		d.S(83, 604, 93);
		d.R(76, 942, 256, 38);
		d.T(152, 970, 22, "+ add section");
		d.S(378, 79, 172);
		d.R(1200, 64, 228, 32);
		d.S(1453, 79, 80);
		d.L(1559, 60, 1559, H);
		d.R(370, 125, 1164, 868);
		d.T(408, 168, 30, "Cedarline Yoga");
		d.S(562, 157, 32);
		d.S(620, 157, 64);
		d.L(370, 190, 1534, 190);
		d.R(372, 191, 1160, 470);
		d.R(374, 193, 116, 20);
		d.R(1018, 167, 503, 44);
		d.H(1018, 167, 503, 44, 10);
		d.T(408, 302, 80, "Yoga for every");
		d.T(408, 372, 80, "body, in the heart");
		d.T(408, 440, 80, "of New York.");
		d.S(408, 472, 355);
		d.S(408, 497, 325);
		d.R(408, 532, 207, 38);
		d.H(408, 532, 207, 38, 8);
		d.C(413, 599, 4);
		d.S(426, 599, 170);
		d.R(963, 242, 532, 312);
		d.S(980, 268, 72);
		d.S(1405, 270, 74);
		d.L(980, 287, 1478, 287);
		[318, 383, 447, 512].forEach((y, i) => {
			d.S(984, y, 66);
			d.S(1072, y - 8, 130);
			d.S(1072, y + 12, 135);
			d.R(1428, y - 12, 46, 24);
			if (i < 3) d.L(980, y + 33, 1478, y + 33);
		});
		d.T(408, 742, 40, "Our products");
		d.S(1435, 732, 62);
		d.R(408, 757, 487, 236);
		d.H(408, 757, 487, 236, 22);
		d.R(909, 757, 287, 213);
		d.H(909, 757, 287, 213, 18);
		d.R(1210, 757, 286, 213);
		d.H(1210, 757, 286, 213, 18);
		d.T(1582, 90, 24, "Edit");
		d.S(1638, 80, 42);
		d.S(1576, 124, 282);
		d.S(1576, 145, 170);
		d.C(1888, 130, 6);
		[[1582, 54], [1666, 34], [1730, 56], [1816, 64]].forEach(([x, w]) => d.S(x, 183, w));
		d.L(1567, 205, W, 205);
		[[226, 245], [365, 384], [502, 521], [576, 596], [651, 670], [788, 807]].forEach(([y, by]) => {
			d.S(1576, y, 70);
			d.R(1576, by, 327, 38);
		});
		[[439, 453], [725, 739]].forEach(([y, by]) => {
			d.S(1576, y, 102);
			d.R(1576, by, 117, 32);
			d.R(1701, by, 125, 32);
		});
		d.S(1576, 297, 295);
		d.S(1576, 317, 300);
		d.S(1576, 860, 302);
		d.S(1576, 913, 170);
		d.R(1860, 903, 44, 22);
		d.T(640, 642, 28, "pick a section, edit it on the right", 1);
		d.A(1060, 622, 1565, 330, -50);
		d.T(84, 720, 26, "pages and sections", 1);
		d.A(150, 700, 150, 620, 10);
	},
	ai: (d) => {
		frame(d, SHELL, 0);
		d.H(0, 0, 1440, H, 46);
		d.S(276, 100, 10);
		d.T(296, 110, 26, "Cedarline Yoga");
		d.S(424, 100, 170);
		d.S(652, 100, 34);
		d.R(716, 92, 12, 12);
		d.S(755, 100, 26);
		d.L(265, 137, 1440, 137);
		[189, 227, 265, 303, 341].forEach((y, i) => {
			d.S(290, y, 12);
			d.S(312, y, 60 + (i * 31) % 70);
		});
		d.R(274, 173, 198, 32);
		d.T(516, 187, 40, "Overview");
		d.R(516, 211, 753, 195);
		d.S(537, 241, 86);
		d.T(537, 284, 30, "cedarline-yoga.saroh.app");
		d.S(581, 315, 266);
		d.S(581, 339, 104);
		d.S(537, 375, 128);
		d.R(1290, 211, 150, 195);
		d.S(516, 441, 272);
		d.S(516, 476, 440);
		d.R(516, 499, 924, 64);
		[688, 860, 1032, 1204, 1376].forEach((x) => d.L(x, 499, x, 563));
		d.S(516, 599, 148);
		d.R(516, 625, 676, 122);
		d.L(516, 686, 1192, 686);
		d.S(533, 645, 210);
		d.S(533, 665, 410);
		d.R(1086, 640, 48, 30);
		d.S(533, 706, 190);
		d.S(533, 726, 465);
		d.R(1086, 701, 90, 30);
		d.S(1217, 599, 62);
		[655, 715, 776, 837].forEach((y) => {
			d.C(1249, y, 12);
			d.S(1278, y - 10, 150);
			d.S(1278, y + 10, 60);
		});
		d.L(1440, 0, 1440, H);
		d.C(1466, 30, 8);
		d.T(1484, 42, 26, "Ask AI");
		[1697, 1743, 1789, 1835, 1881].forEach((x) => d.C(x, 30, 9));
		d.L(1457, 62, 1903, 62);
		d.R(1646, 80, 257, 36);
		d.S(1660, 98, 230);
		d.S(1477, 139, 180);
		[174, 195, 216, 237].forEach((y) => d.S(1457, y, 440));
		d.S(1457, 257, 40);
		d.R(1457, 284, 446, 185);
		d.L(1457, 321, 1903, 321);
		d.S(1470, 302, 52);
		d.S(1643, 302, 48);
		d.S(1778, 302, 38);
		[341, 378, 414, 451].forEach((y, i) => {
			d.S(1470, y, 110 + (i * 23) % 30);
			d.S(1643, y, 50);
			d.S(1790, y, 26);
			if (i < 3) d.L(1457, y + 18, 1903, y + 18);
		});
		d.S(1481, 486, 106);
		d.R(1457, 512, 446, 136);
		d.L(1457, 580, 1903, 580);
		[[535, 555, 527], [604, 624, 595]].forEach(([a, b, by]) => {
			d.S(1470, a, 64);
			d.S(1470, b, 120);
			d.R(1789, by, 101, 38);
			d.T(1803, by + 26, 20, "Book here");
		});
		d.S(1457, 685, 440);
		d.S(1457, 705, 280);
		d.S(1515, 741, 110);
		d.R(1457, 775, 147, 38);
		d.R(1613, 775, 166, 38);
		d.R(1457, 876, 446, 100);
		d.S(1472, 902, 130);
		d.R(1854, 928, 42, 40);
		d.T(700, 905, 30, "the rows behind each answer →", 1);
		d.A(1180, 885, 1450, 420, -40);
		d.T(760, 962, 28, "book straight from the reply →", 1);
		d.A(1200, 950, 1785, 600, -60);
	},
};

export const MODS = [
	{
		id: "cal",
		name: "Calendar",
		sub: "Month view, money per day",
		url: "Saroh / Cedarline Yoga / Business calendar",
		img: "/shots/yoga-calendar.webp",
		alt: "Saroh business calendar for a demo yoga studio, December: each day lists bookings, classes, renewals and invoices, with a panel for the chosen day.",
		pts: [
			"A month view of the whole business: each day lists its bookings, orders, classes, renewals and invoices, with the money in.",
			"A line for the month across the top: in so far, out so far, net, still due and overdue.",
			"Nothing is typed into the calendar: it's read from orders, subscriptions, invoices and bookings. Pick a day for what's coming up.",
		],
	},
	{
		id: "bk",
		name: "Bookings",
		sub: "Week grid, free times",
		url: "Saroh / Cedarline Yoga / Bookings",
		img: "/shots/yoga-bookings.webp",
		alt: "Saroh bookings week grid for a demo yoga studio, with booked sessions, free times and closed hours.",
		pts: [
			"A week of sessions for a yoga studio, with each day's session count and the free times around them.",
			"Sessions, people, free times and money booked summed up top, in the studio's own time zone.",
			"Calendar or List, filtered by who is working, and bookings can go on Google Calendar.",
		],
	},
	{
		id: "page",
		name: "Booking page",
		sub: "Public, for customers",
		url: "Cedarline Yoga / Book",
		img: "/shots/yoga-book.webp",
		alt: "Public booking page for a demo yoga studio: a private session, a chosen time and a dark summary card with the price.",
		pts: [
			"The page a customer books on: pick a session, then a time, then add your details.",
			"A summary card keeps What, When, Who and the price in view the whole way.",
			"Customers confirm their email with a code, no password. The booking page on this site uses the same public API.",
		],
	},
	{
		id: "prod",
		name: "Products",
		sub: "Editor, stock, variants",
		url: "Saroh / Cedarline Yoga / Products / Studio towel",
		img: "/shots/yoga-product-edit.webp",
		alt: "Saroh product editor for a studio towel: basics, price, category, description, visibility, variants and stock per location.",
		pts: [
			"One editor for a product: basics, description, care and use, photos and videos, visibility, variants and stock.",
			"Stock is counted per location with a low-stock level, and promised stock updates itself as orders come in.",
			"Add variants for sizes, shades or colours; each keeps the description and gets its own stock count.",
		],
	},
	{
		id: "site",
		name: "Website builder",
		sub: "The owner's own site",
		url: "Saroh / Cedarline Yoga / Website",
		img: "/shots/site-editor.webp",
		alt: "Saroh's website editor: the page list on the left, the yoga studio's home page in the middle with a section selected, and its settings on the right.",
		pts: [
			"An owner edits their own site in place: pick a section on the page and change it on the right.",
			"Desktop, tablet and phone previews, with every change kept as a draft until the owner publishes.",
			"A CI check holds merchant-site animation to a fade or rise of 200 ms at most, because a bakery's menu shouldn't bounce.",
		],
	},
	{
		id: "ai",
		name: "Ask AI",
		sub: "Answers, owner confirms",
		url: "Saroh / Cedarline Yoga / Ask AI",
		img: "/shots/yoga-ask-ai-answer.webp",
		alt: "Ask AI answering 'When do I have free time this week?' with a table of services and free times to book.",
		phone: "/shots/ask-hero-phone.webp",
		phoneAlt: "Ask AI on a phone, answering in Saroh.",
		pts: [
			"Ask AI answers from the business's own records in English, Hindi or Hinglish, and shows the rows behind each answer.",
			"Answers come with next steps, like booking a free time straight from the reply. Changes wait for the owner's OK.",
			"Claude and ChatGPT can connect too, with the owner's permissions. They can't publish, refund or see sensitive customer details.",
		],
	},
];

const CACHE = {};
export const getSketch = (m) =>
	CACHE[m.id] || (CACHE[m.id] = sketch(m.id.length * 131 + 7, 1, DRAW[m.id]));
