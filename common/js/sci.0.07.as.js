//GENERAl FUNCTIONS
function slugify(text) {
	return text.toString().toLowerCase()
		.replace(/\s+/g, '-') // Replace spaces with -
		.replace(/[^\w\-]+/g, '') // Remove all non-word chars
		.replace(/\-\-+/g, '-') // Replace multiple - with single -
		.replace(/^-+/, '') // Trim - from start of text
		.replace(/-+$/, ''); // Trim - from end of text
}
function getScParameters() {
	// Get the current URL
	const url = window.location.href;
	
	// Create a URL object to easily work with parameters
	const urlObj = new URL(url);
	const params = urlObj.searchParams;
	
	// Create an object to store the _sc parameters
	const scParams = {};
	let hasScParams = false;
	
	// Iterate through all parameters
	for (const [key, value] of params.entries()) {
	  if (key.startsWith('cq_')) {
		scParams[key] = value;
		hasScParams = true;
	  }
	}
	
	// Return the _sc parameters object or null if none found
	return hasScParams ? scParams : null;
  }

function detectP() {
	let moves = 0;

	window.addEventListener('mousemove', function () {
		if (!SCC.isP) {
			if (moves < 10) {
				moves++;
			} else {
				SCC.isP = true;
				SCC.productLinkAction();
				window.removeEventListener('mousemove', {
					passive: false
				});

			}

		}

	});

	window.addEventListener('scroll', function () {
		if (!SCC.isP) {
			if (moves < 10) {
				moves++;

			} else {
				SCC.isP = true;
				SCC.productLinkAction();
				window.removeEventListener('scroll', {
					passive: false
				});
			}
		}

	});
	window.addEventListener('touchstart', function () {
		if (!SCC.isP) {
			SCC.isP = true;
			SCC.productLinkAction();
			window.removeEventListener('touchstart', {
				passive: false
			});
		}

	});

}
Array.prototype.unique = function () {
	return this.filter(function (value, index, self) {
		return self.indexOf(value) === index;
	});
}

Array.prototype.remove = function () {
	var what,
		a = arguments,
		L = a.length,
		ax;
	while (L && this.length) {
		what = a[--L];
		while ((ax = this.indexOf(what)) !== -1) {
			this.splice(ax, 1);
		}
	}
	return this;
};

window.delay = (function () {
	let timer = 0;
	return function (callback, ms) {
		clearTimeout(timer);
		timer = setTimeout(callback, ms);
	};
})();


function m2i(val) {
	return Math.round(val * 39.3701);

}
function mm2i(val) {
	return Math.round(val * 0.0393701)

}

function m2iNoRound(val) {
	return val * 39.3701;

}

function slabSizes(slab, type = 'actual') {
	let out = '';

	if (type === 'usableSidesAll') {
		let usableA = 0;
		let usableB = 0;
		let usableC = 0;
		let usableD = 0;
		let usableE = 0;
		let usableF = 0;

		if (slab['UsableA'] > 0) {
			usableA = Math.round(mm2i(slab['UsableA']));
		}
		if (slab['UsableB'] > 0) {
			usableB = Math.round(mm2i(slab['UsableB']));
		}
		if (slab['UsableC'] > 0) {
			usableC = Math.round(mm2i(slab['UsableC']));
		}
		if (slab['UsableD'] > 0) {
			usableD = Math.round(mm2i(slab['UsableD']));
		}
		if (slab['UsableE']) {
			usableE = Math.round(mm2i(slab['UsableE']));
		}
		if (slab['UsableF']) {
			usableF = Math.round(mm2i(slab['UsableF']));
		}

		let allDimensions = [];
		if (usableA > 0) {
			allDimensions.push(usableA);
		}
		if (usableB > 0 && !allDimensions.includes(usableB)) {
			allDimensions.push(usableB);
		}
		if (usableC > 0 && !allDimensions.includes(usableC)) {
			allDimensions.push(usableC);
		}
		if (usableD > 0 && !allDimensions.includes(usableD)) {
			allDimensions.push(usableD);
		}
		if (usableE > 0 && !allDimensions.includes(usableE)) {
			allDimensions.push(usableE);
		}
		if (usableF > 0 && !allDimensions.includes(usableF)) {
			allDimensions.push(usableF);
		}

		if (usableE > 0 && usableF > 0) {
			out += usableA + ' X &ldquo;' + usableF + ' &ldquo; | ' + usableC + 'X &ldquo;' + usableD;
		} else {
			allDimensions.sort((a, b) => b - a);

			if (allDimensions.length > 3) {
				allDimensions = [allDimensions[0], allDimensions[2], allDimensions[1], allDimensions[3]];
			}

			out += allDimensions.join('&ldquo; x ') + '&ldquo;';
		}
	}

	if (type === 'usableSides' || type === 'usableSide') {
		let usableA = 0;
		let usableB = 0;

		if (slab['UsableA'] > 0) {
			usableA = Math.round(mm2i(slab['UsableA']));
		}
		if (slab['UsableB'] > 0) {
			usableB = Math.round(mm2i(slab['UsableB']));
		}

		if (slab['UsableA'] > 0 && slab['UsableC'] > 0) {
			usableA = Math.max(Math.round(mm2i(slab['UsableA'])), Math.round(mm2i(slab['UsableC'])));
		}
		if (slab['UsableB'] > 0 && slab['UsableD'] > 0) {
			usableB = Math.max(Math.round(mm2i(slab['UsableB'])), Math.round(mm2i(slab['UsableD'])));
		}

		const usable1 = Math.max(usableA, usableB);
		const usable2 = Math.min(usableA, usableB);

		out += usable1 + '&ldquo; x ' + usable2 + '&ldquo;';
	}

	if (type === 'actual') {
		const usableA = Math.round(m2i(slab['Length_Actual']));
		const usableB = Math.round(m2i(slab['Width_Actual']));
		const usable1 = Math.max(usableA, usableB);
		const usable2 = Math.min(usableA, usableB);
		out += usable1 + '&ldquo; x ' + usable2 + '&ldquo;';
	}

	if (type === 'actual_decimal') {
		//alert('decimal');

		const usableA = Math.round(m2iNoRound(slab['Length_Actual'])*100)/100;
		const usableB = Math.round(m2iNoRound(slab['Width_Actual'])*100)/100;
		const usable1 = Math.max(usableA, usableB);
		const usable2 = Math.min(usableA, usableB);
		out += usable1 + '&ldquo; x ' + usable2 + '&ldquo;';
	}

	if (type === 'nominal') {
		if (slab['Length_Nominal'] && slab['Width_Nominal']) {
			const usableA = Math.round(slab['Length_Nominal']);
			const usableB = Math.round(slab['Width_Nominal']);
			const usable1 = Math.max(usableA, usableB);
			const usable2 = Math.min(usableA, usableB);
			out += usable1 + '&ldquo; x ' + usable2 + '&ldquo;';
		}
	}

	return out;
}




function SCN(options) {
	this.options = options;

	this.placeholderIMG = 'https://slabcloud.com/common/images/thumb-light.svg';

	const urlOptions = getScParameters();


	console.log(urlOptions);
	
	if (typeof options === 'object' && options !== null) {
		this.company = options.company;
	} else {
		this.company = options;
	}

	if(options.noreflections){
		this.noreflections = options.noreflections;
	}
	if(options.hideFilters){
this.hideFilters = options.hideFilters;
	}

	if(options.hideResetBtn){
this.hideResetBtn = true;
	}else{
this.hideResetBtn = false;
	}



	
	this.slabImageRoot = 'https://slabcloud.com/slabs/' + this.company + '/';
	if(options.slabFolder){

		this.slabImageRoot = 'https://slabcloud.com/slabs/' + options.slabFolder + '/';
	}

	this.APIRoot = 'https://slabcloud.com/api/v2/';
	this.textures = 'https://slabcloud.com/scdata/textures/';
//	if(this.company=='mogastone'){ this.textures = 'https://slabcloud.com/scdata/textures/c/'+this.company+'/'; }


	this.slabThumbs = this.textures + '600/';
	this.theme = 'light'
	if( document.getElementById("sc-inventory")){
	const scTheme = document.getElementById("sc-inventory").dataset.theme;
	if (scTheme) {
		this.theme =scTheme;
	
		if (scTheme == 'dark_reflections' && !this.noreflections) {
			this.slabThumbs = this.textures + '640/';
		}
	}

}

	if(options.thumbFolder){
		this.slabThumbs = this.textures +options.thumbFolder+ '/';

	}
	this.isP = false;
	this.visualizerDisplayed = false;
	this.isFetching = false;
	this.kioskMode = false;
	this.pageType = null;
	this.paintBrand = 'bm';
	this.urlMode = 'hash';
	this.pluginMode = 'spa';
	this.modals = {};
	this.dimensions = 'usableSide';
	this.ignoreImageCase=false;
	this.isZoomAvailable = false;
	this.isZoomEnabled = false;
	if (typeof Panzoom === "function") { 
	this.isZoomAvailable = true;

}


	this.modals.bookmatch = '<div id="sc-bookmatch" class="uk-modal-container" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-body"><div class="box-inner"><iframe scrolling="yes" allowfullscreen="true" id="bookmatch-iframe" src="" height="800" width="100%"></iframe></div></div></div></div>';
	this.modals.measure = '<div id="sc-measure" class="uk-modal-container" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-body"><div class="box-inner"><iframe scrolling="yes" allowfullscreen="true" id="measure-iframe" src="" height="800" width="100%"></iframe></div></div></div></div>';
	this.modals.edges = '<div id="edges" class="uk-modal-container" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div id="edges-frame"></div></div></div>';
	this.modals.sharer = '<div id="sharer" class="uk-modal-container" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div id="sharer-frame"></div></div></div>';
	this.modals.scPrompt = '<div id="scprompt-window"  uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default pi-close" type="button" uk-close></button><div class="uk-modal-header"> <h2 class="uk-modal-title sc-prompt-header"></h2> </div> <div class="uk-modal-body"> <fieldset class="uk-fieldset"> <div class="uk-margin"> <div class="uk-form-controls"> <input class="uk-input pi-reset" id="sc-prompt-input" type="text" required placeholder=""> </div> </div> </fieldset> </div> <div class="uk-modal-footer uk-text-right"> <button class="uk-button uk-button-default uk-modal-close" type="button">Cancel</button> <button id="scprompt-ok" class="uk-button uk-button-primary" type="submit">OK</button> </div> </div> </div>';

	//this.modals.slab3d = '<div id="slab3d" class="uk-modal-container" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-body no-padding"><div class="box-inner"><iframe scrolling="yes" allowfullscreen="true" id="slab3d-iframe" src="" width="100%"></iframe></div></div></div></div>';
	this.modals.colormatch = '<div id="colormatch" class="uk-modal-container2" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-body color-page"><div class="box-inner"><div class="paint-brand-selector"><label class="uk-form-label uk-width-1-2" for="form-stacked-text">Paint Brand</label><select id="paint-brand-selector" class="uk-select"><option value="bh">Behr</option><option value="bm">Benjamin Moore</option><option value="pg">PPG</option><option value="sw">Sherwin Williams</option><option value="vp">Valspar</option><option value="fb">Farrow & Ball</option></select></div><div id="selected-color">SELECTED COLOR</div><div id="colortool">COLOR MATCH</div></div></div></div></div>';
	//this.modals.inquiry = '<div id="sc-inquiry-form-modal" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-header"><h2 class="uk-modal-title inquiry-title">Inquire About this slab</h2></div><div class="uk-modal-body"><form id="inquiry-form" action="https://example32137652136756.com" ><div id="inquiry" class="uk-grid-small" uk-grid><div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">First Name</label><input name="firstName" class="uk-input sc-validate" type="text" placeholder="First Name"></div><div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Last Name</label><input  name="lastName" class="uk-input sc-validate" type="text" placeholder="Last Name"></div><div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Email</label><input name="email" class="uk-input sc-validate" type="email" placeholder="Email"></div><div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Phone</label><input name="phone" class="uk-input sc-validate" type="phone" placeholder="Phone"></div><div id="iq-fields"></div><div class="uk-width-1-1"><textarea name="comment" class="uk-textarea sc-validate" rows="5" placeholder="Textarea">I would like to get more information about this slab.</textarea></div></div></div><div class="uk-modal-footer uk-text-right"><button class="uk-button uk-button-default uk-modal-close" type="button">Cancel</button><button id="inquiry_send" class="uk-button uk-button-primary " type="button">Send</button></div></div></form></div>';
	this.modals.details = '<div id="sc-product-page" class="uk-modal-full" uk-modal><div class="uk-modal-dialog sc-detail-page" uk-height-viewport uk-overflow-auto><div class="uk-container uk-container-large1 product-detail-section"><button class="uk-modal-close-full uk-close-large sc-detail-close" type="button" uk-close></button><h2 id="sc-pp-title"></h2><div class="uk-grid-collapse uk-child-width-1-2@l uk-grid-small " uk-grid><div class="uk-width-1-2@l"><div id="full-product-img" class="sc-ppage-img-container"></div><p uk-margin class="sc-toolbar"><ul id="product-icons" class="uk-iconnav"></ul></p></div><div class="uk-width-1-2@l"><div class="sc-pp-right"><ul class="spec-switcher" uk-tab uk-switcher><li><a class="specs-trigger" href="#"><span> SPECS</span></a></li></ul><ul class="uk-switcher uk-margin"><li><div id="product-fields"></div><p id="sc-product-description"> </p></li><li id="applications-list"></li></ul></div></div></div><div class="sc-product-bottom"><div id="sc-product-information"></div></div></div><div class="uk-container sc-slabs-list-title"><h2 class="uk-heading-line uk-text-center"><span id="sc-slab-count"> AVAILABLE SLABS</span></h2></div><div id="slablist" class="uk-container"></div></div><a style="display:none;" target="_blank" href="#" id="slab-pdf-download" download>Download PDF</a></div>';
	this.modals.visualizer = '<div id="visualizer-modal" class="uk-modal-full" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-body"><div id="viz-wrapper" class="box-inner"></div></div></div></div>';
	this.modals.slab3d = '<div id="slab3d-modal" class="uk-modal-full" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-body"><div id="slab3d-wrapper" class="box-inner"></div></div></div></div>';
	this.modals.ar = '<div id="ar-modal" class="uk-modal-full" uk-modal stack="true"><div class="uk-modal-dialog"><button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-body" style="height:100%"><div id="ar-wrapper" class="box-inner" style="height:100%;"><iframe class="sc-iframe2 visualizer" src="" frameborder="0" scrolling="yes" allow="web-share; gyroscope; accelerometer; vr; camera; xr-spatial-tracking;" allowfullscreen="allowfullscreen" style="width:100%; height:100%;" id="ar-iframe"></iframe> </div></div></div></div>';

	this.modals.offsiteContent = '<div class="uk-offcanvas-content "><div id="sc-wishlist-panel" uk-offcanvas="overlay: true"><div class="uk-offcanvas-bar uk-background-default uk-box-shadow-small"><div class="wishlist-title">Wish List<ul class="uk-iconnav"><li style="display:none;" class="sc-pointer" id="sc-wishlist-clear"><a title="Clear Wishlist" href="#clear" uk-icon="icon: trash"></a></li>';
	
	this.modals.offsiteContent += '<li class="sc-pointer" id="sc-wishlist-download"><a title="PDF Download" href="#" target="_blank" uk-icon="icon: file-text" class="pdf-btn"></a>';
	this.modals.offsiteContent += '<li class="sc-pointer" id="sc-wishlist-pages-download"><a title="Multi-page PDF Download" href="#" target="_blank" uk-icon="icon: pages; ratio: 2" class="pdf-pages-btn"></a></li>';
	this.modals.offsiteContent += '<li  class="sc-pointer" id="wishlist-inquiry"><button  style="display:none;" class="wishlist-inquiry-btn uk-button sc-accent btn sc-tiny-btn">INQUIRE <span style="display:none;" class="uk-icon sc-right" uk-icon="icon: calculator"></span></li></ul></div><div class="favorite-list" id="sc-wishlist"></div></div></div><div id="sc-filter-panel" uk-offcanvas="flip: true; overlay: true"><div class="uk-offcanvas-bar uk-box-shadow-small"><div class="wishlist-title">Inventory Filter<hr><div id="side-filters"></div><br></div></div></div></div>    ';
	this.modals.sideButtons = '<div class="sc-side-panel"><ul class="uk-iconnav sc-side-icons uk-iconnav-vertical"><li><a class="sc-wishlist-toggle uk-icon active " uk-toggle="target: #sc-wishlist-panel" href="#" uk-icon="icon: heart" aria-expanded="false" title="No slabs saved"></path></svg></a></li>';
	this.modals.sideButtons += '<li id="sc-filter-sidebtn"><a class="active" href="#"  uk-toggle="target: #sc-filter-panel"  uk-icon="icon: filter"></a></li>';
	this.modals.sideButtons += '</ul></div>'

	this.gridSizes = [];
	this.gridSizes[3] = 'uk-width-1-1 uk-width-1-2@s uk-width-1-2@m uk-width-1-3@l uk-width-1-3@xl';
	this.gridSizes[4] = 'uk-width-1-1 uk-width-1-2@s uk-width-1-3@m uk-width-1-4@l uk-width-1-4@xl';
	this.gridSizes[5] = 'uk-width-1-1 uk-width-1-2@s uk-width-1-3@m uk-width-1-4@l uk-width-1-5@xl';
	this.gridSize = 3;
	this.filter = {};



	this.SCN = {
		sqM2sqF: function (val) {
			return Math.round(val * 10.7639);
		},
		m2i: function (val) {
			return Math.round(val * 39.3701);

		},
		mm2i: function (val) {
			return Math.round(val * 0.0393701);

		},
		usableA: function (data) {
			return Math.round(data.UsableA * 0.0393701);
		},
		usableB: function (data) {
			return Math.round(data.UsableB * 0.0393701);
		},
		usableC: function (data) {
			return Math.round(data.UsableC * 0.0393701);
		},
		usableD: function (data) {
			return Math.round(data.UsableD * 0.0393701);
		}
	};


	for (let k in options) {
		if (options.hasOwnProperty(k)) {

			this[k] = options[k];

			// Do things here
		}
	}

	if (urlOptions) {
		if (!this.filter) { this.filter = {}; }

		for (const [key, value] of Object.entries(urlOptions)) {
			this.filter[key] = value;
		  }



	}
	

}

SCN.prototype.textColor = function (color) {
	// Text Color Class for Color Palette name

	let out = 'sc-light';
	const rgb = color.split(',');
	const colorAvg = (parseInt(rgb[0]) + parseInt(rgb[1]) + parseInt(rgb[2])) / 3;
	if (colorAvg > 150) {
		out = 'sc-dark';
	}

	return out;

}


/* ZOOM FUNCTIONALITY */


SCN.prototype.enableZoom = function() {
	
	jQuery('.uk-lightbox-items img').removeClass('slabZoom');
	jQuery('.uk-lightbox-items li.uk-active img').addClass('slabZoom');
	let zoomElement = document.getElementsByClassName("slabZoom")[0];
	this.panzoom = Panzoom(zoomElement, {
		maxScale: 2.5,
		minScale: 1,
		cursor: 'zoom-in'
	});
	zoomElement.parentElement.addEventListener('wheel', this.panzoom.zoomWithWheel)
}

SCN.prototype.disableZoom = function() {
	if (typeof this.panzoom !== "undefined") {
		this.panzoom.destroy();
	}
	this.isZoomEnabled = false;
	this.isZoomedIn = false;

}

SCN.prototype.handleZoom = function(){
	this.disableZoom();
	jQuery('.uk-active img').unbind().click(function () {
		if (!SCC.isZoomedIn) {
			SCC.panzoom.zoom(1.7)
			SCC.isZoomedIn = true;
		} else {
			SCC.panzoom.zoom(1)
			SCC.isZoomedIn = false;
		}

	});


	if (!this.isZoomEnabled) {
		this.enableZoom();
		this.isZoomEnabled = true;
	} else {
		this.disableZoom();


	}

}




SCN.prototype.sortList = function (list, property, order = "asc") {
	order = order.toLowerCase();
	if (order == 'asc') {
		list.sort((a, b) => {
			if (!a[property]) { a[property] = ''; }
			if (!b[property]) { b[property] = ''; }
			let fa = a[property].toLowerCase(),
				fb = b[property].toLowerCase();

			if (fa < fb) {
				return -1;
			}
			if (fa > fb) {
				return 1;
			}
			return 0;
		});

	} else {
		list.sort((b, a) => {
			if (!a[property]) { a[property] = ''; }
			if (!b[property]) { b[property] = ''; }
			let fa = a[property].toLowerCase(),
				fb = b[property].toLowerCase();

			if (fa < fb) {
				return -1;
			}
			if (fa > fb) {
				return 1;
			}
			return 0;
		});



	}

}


SCN.prototype.sqM2sqF = function (val) {
	return Math.round(val * 10.7639);
}

SCN.prototype.m2i = function (val) {
	return Math.round(val * 39.3701);
	//return Math.round(val * 39.3701 * 100) / 100;

}
SCN.prototype.mm2i = function (val) {
	return Math.round(val * 0.0393701)

}

SCN.prototype.slabLength = function (slab) {

	let result = this.SCN.m2i(parseFloat(slab['Length_Actual']));
	if (this.dimensions == 'usableSide') {
		result = this.SCN.usableA(slab);
	}
	if (this.dimensions == 'nominal') {
		result = slab.Length_Nominal;
	}
	

	return result;
}

SCN.prototype.slabWidth = function (slab) {
	let result = this.SCN.m2i(parseFloat(slab['Width_Actual']));
	if (this.dimensions == 'usableSide') {
		result = this.SCN.usableB(slab);
	}

	if (this.dimensions == 'nominal') {
		console.log('Nominal');
		result = slab.Width_Nominal;
	}
	return result;
}



SCN.prototype.generateURL = function (slab) {

	//let permalink = '#';
	let permalink =window.location.href.split('#')[0]+'#';
	if (this.urlMode == 'slash') {
		permalink = '';
	}


	let materialLink = slugify(slab.Material) + '';
	if (this.pageType == 'material') {
		materialLink = '../' + slugify(slab.Material);
	}


	let url = permalink + materialLink + '/' + slugify(slab.Name);
	return url;
}

SCN.prototype.slabImage = function (slabID, isThumb) {
	var extention = '.jpg';
	if (isThumb) {
		extention = '_thumb.jpg';
	}

	if(!this.ignoreImageCase){
	return this.slabImageRoot + slabID.toString().toLowerCase() + extention;
	}else{
		return this.slabImageRoot + slabID + extention;

	}
}

SCN.prototype.slabImageN = function (slab,texture, isThumb) {
	
	let out = null;
	var extention = '.jpg';
	if (isThumb) {
		extention = '_thumb.jpg';
	}
	let imgFolder = this.slabImageRoot;
	if(slab.slab_folder){

		imgFolder = 'https://slabcloud.com/slabs/' + slab.slab_folder + '/';
	}

	if(!this.ignoreImageCase){
	out= imgFolder + slab['SlabID'].toString().toLowerCase() + extention;
	}else{
	out= imgFolder + slab['SlabID'] + extention+'?test=1';

	}

return out;

}



SCN.prototype.getPageRoute = function () {

	let out = null;

	if (this.wp_root_url && this.urlMode != 'hash') {
		const currentPagePath = window.location.pathname;
		const wp_root_urls = this.wp_root_url.split(',');
		let extractedPath = null;
		wp_root_urls.forEach(function (wp_root_url) {
			if (currentPagePath.indexOf('/' + wp_root_url) !== -1)
				if (currentPagePath.split(wp_root_url + '/')[1]) {
					extractedPath = currentPagePath.split(wp_root_url + '/')[1];
				}
		});


		out = {
			material: extractedPath.split('/')[0],
			name: extractedPath.split('/')[1]
		};
	} else {


		if (this.urlMode == 'hash') {
			const hash = window.location.hash.substr(1);

			if (hash && hash.length > 0) {
				const hashParts = hash.split('/');
				out = {
					material: hashParts[0],
					name: hashParts[1]
				};

			}
		}
	}

	return out;

}

SCN.prototype.addModals = function (target) {

	let modals = this.modals;
	Object.keys(modals).forEach(function (key, index) {
		jQuery(target).append(modals[key]);
	});


	/*
setTimeout(function(){	
	if(companyConfig.inquiry_form){
console.log(JSON.parse(companyConfig.inquiry_form));

	}
},3000);
*/

}

SCN.prototype.formConditionActions = function (formID, d) {

	let conditions = [];
	let sortedConditions = {};
	if (d.items) {
		d.items.forEach((item) => {
			if (item.condition_source) {
				let condition = {
					src: item.condition_source,
					value: item.condition_value,
					target: item.name
				};
				//			console.log(condition)
				conditions.push(condition);
			}
		});
	}

	if (conditions.length > 0) {
		conditions.forEach(function (condition) {
			if (!sortedConditions[condition.src]) {
				sortedConditions[condition.src] = {
					value: condition.value,
					targets: []
				};
			}
			sortedConditions[condition.src].targets.push(condition.target);

		});
	}

	//console.log(sortedConditions)
	for (const property in sortedConditions) {

		const items = sortedConditions[property].targets;
		jQuery('#' + formID + '-form').find('[data-source="' + property + '"]').change(function () {
			const input = $(this);
			let showItem = false;
			if (input.hasClass('uk-checkbox')) {
				if (input.is(':checked')) {
					showItem = true;
				}
			}

			if (input.hasClass('uk-select')) {
				if (input.val() == sortedConditions[property].value) {
					showItem = true;
				}
			}


			items.forEach(function (item) {
				if (showItem) {
					jQuery('.sc-conditioned[data-target="' + item + '"]').show();
				} else {
					jQuery('.sc-conditioned[data-target="' + item + '"]').hide();
				}

			});

		});

	}

}



SCN.prototype.addForms = function (target, companyConfig) {

	if (companyConfig.inquiry_form) {
		let formData = JSON.parse(companyConfig.inquiry_form);
		let inquiryForm = this.createForm(formData, 'sc-inquiry-form');
		jQuery(target).append(inquiryForm);
		this.formConditionActions('sc-inquiry-form', formData);
	}

	if (companyConfig.quote_form) {
		let formData = JSON.parse(companyConfig.quote_form);
		let quoteForm = this.createForm(formData, 'sc-quote-form');
		jQuery(target).append(quoteForm);
		this.formConditionActions('sc-quote-form', formData);
	}

	if (companyConfig.product_email) {
		let formData = JSON.parse(companyConfig.product_email);
		formData.isShare = true;
		let productEmailForm = this.createForm(formData, 'sc-product-email-form');
		jQuery(target).append(productEmailForm);
		this.formConditionActions('sc-product-email-form', formData);
	}

	if (companyConfig.slab_email) {
		let formData = JSON.parse(companyConfig.slab_email);
		formData.isShare = true;
		let slabEmailForm = this.createForm(formData, 'sc-slab-email-form');
		jQuery(target).append(slabEmailForm);
		this.formConditionActions('sc-slab-email-form', formData);
	}

	if (companyConfig.wishlist_form) {
		let wishlistForm = this.createForm(JSON.parse(companyConfig.wishlist_form), 'sc-wishlist-form');
		jQuery(target).append(wishlistForm);
	}

}

SCN.prototype.wishlistNotification = function (slabID, action) {

	var icon = 'check';
	var text = 'added to';
	if (action == 'remove') {
		text = 'removed from';
		icon = 'trash';
	}
	UIkit.notification({
		message: '<div class="wishlist-notification"><span uk-icon="icon: ' + icon + '"></span> <img src="' + this.slabImageRoot + slabID.toString().toLowerCase() + '_thumb.jpg"> was ' + text + ' your wishlist</div>',
		timeout: 2000
	});

}

SCN.prototype.wishListActions = function () {
	jQuery('.sc-fav-delete').on('click', function () {
		var item = jQuery(this).parent().parent();
		SCC.slabFav('remove', item.data('slabid'));
		item.addClass('uk-animation-slide-left-medium uk-animation-reverse');
		setTimeout(function () {
			item.remove();
			SCC.updateWishList();
		}, 1000);
	});
}

SCN.prototype.params = function (data) {
	let out = '?';
	if (data) {
		if (Object.keys(data).length > 0) {
			out = '?' + jQuery.param(data);

		}
	}
	return out;
}

SCN.prototype.getWishList = function () {
	let out = false;
	let fav_slabs = localStorage.getItem('sc_favorites_' + this.company);
	if (typeof fav_slabs !== 'undefined') {
		let favoriteSlabs = JSON.parse(fav_slabs);
		out = favoriteSlabs;
	}
	this.wishlist = out;
	return out;
}



SCN.prototype.checkFavorites = function () {
	var fav_slabs = localStorage.getItem('sc_favorites_' + this.company);
	if (fav_slabs !== null) {
		let favoriteSlabs = JSON.parse(fav_slabs);
		jQuery('.sc-slab-item').each(function () {
			var slabID = jQuery(this).data('slabid');
			if (favoriteSlabs.indexOf(slabID) != -1) {
				jQuery(this).find('.sc-wishlist-btn').addClass('active');
			}
		});
	}
}


SCN.prototype.slabFav = function (action, slabID) {
	const fav_slabs = 'sc_favorites_' + this.company;
	const savedSlabs = localStorage.getItem(fav_slabs);
	if (action == 'add') {
	
			jQuery('.sc-wishlist-toggle').removeClass('uk-animation-scale-down');

		setTimeout(function(){
		jQuery('.sc-wishlist-toggle').addClass('uk-animation-scale-down');
		
	},600);

		if (savedSlabs == null) {
			let slabsF = [];
			slabsF.push(slabID);
			localStorage.setItem(fav_slabs, JSON.stringify(slabsF));

		} else {
			let slabsF = JSON.parse(savedSlabs).unique();
			slabsF.push(slabID);
			localStorage.setItem(fav_slabs, JSON.stringify(slabsF));
		}
		SCC.favorites = slabsF;
	}

	if (action == 'remove') {

		var slabsF = JSON.parse(savedSlabs).unique();

		slabsF.remove(slabID)
		localStorage.setItem(fav_slabs, JSON.stringify(slabsF));
		this.favorites = slabsF;
	}

	if (action == 'clear') {
		localStorage.removeItem(fav_slabs);

		localStorage.removeItem('sc_wishlist_' + this.company);

	}
}


SCN.prototype.filterReset = function () {
	let preservedTags = false;
	let preservedStatus = false;
	if (this.filter.tags){
		preservedTags = {tags:this.filter.tags};
	}
	if (this.filter.cq_status){
		preservedStatus = {cq_status:this.filter.cq_status};
	}

	this.filter = {};
	if(preservedTags){
		this.filter = preservedTags;
	}
	if(preservedStatus){
		this.filter = preservedStatus;
	}

	jQuery('.sc-resetable').val('');
	jQuery('.color-select').removeClass('active');
	this.getList(false);
}

SCN.prototype.showLoader = function () {
	jQuery('#sc-inventory-loader').fadeIn(200);
}
SCN.prototype.hideLoader = function () {
	jQuery('#sc-inventory-loader').fadeOut(200);
}
SCN.prototype.getList = function (preserved) {

	if (!this.isFetching) {
		this.isFetching = true;
		jQuery('#sc-inventory-loader').fadeIn(200);
		if(this.nothumbs){
			this.filter.nothumbs = true;
		}
		console.log(this.filter);

		let hideMaterials = '';
		if(this.hideMaterials){
			if(this.hideMaterials.length > 0){
				hideMaterials = '&hideMaterials='+this.hideMaterials.join(',');
				
			}
	
		}

		let showBlanks = '';
		if(this.extraParams){
			if(this.extraParams.showBlanks){
				showBlanks = '&showBlanks=true';
			}

		}
		if(this.showBlanks){
			showBlanks = '&showBlanks=true';
		}


		let url = this.APIRoot + 'inventory/' + this.company + this.params(this.filter)+hideMaterials+showBlanks;

		const thisObj = this;
		jQuery.get(url, function (d) {


			let html = SCC.generateInventory(d.inventory);
			jQuery('#sc-inventory').html(html);
			jQuery('#sc-inventory-loader').fadeOut(100);
			setTimeout(function () {
				thisObj.isFetching = false;

			}, 200)


			SCC.productLinkAction();
			//	thisObj.isFetching = false;


		});

	}


}
SCN.prototype.productLinkAction = function () {
	jQuery('.sc-product-link').unbind().click(function (e) {

		if (SCC.pluginMode == 'spa' || SCC.isP) {
			e.preventDefault();
			let url = jQuery(this).prop('href');
			SCC.currentProductPage = url;
			if(!SCC.disableHistory){
			history.pushState(null, null, url);
			}
			let material = null;
			if(jQuery(this).data('material')){
			 material = jQuery(this).data('material');
			}
			
			let slug = jQuery(this).data('slug');

			SCC.getProduct(slug,material);
		}

	});

}
SCN.prototype.copyURL = function () {

	var temp = document.createElement('input'),
		url = window.location.href;
	document.body.appendChild(temp);
	temp.value = url;
	temp.select();
	document.execCommand('copy');
	document.body.removeChild(temp);
	UIkit.notification({
		message: '<div class="form-notification"><span uk-icon="icon: check"></span>This link has been copied to clipboard</div>',
		timeout: 3000
	});
}

SCN.prototype.updateWishlistDownloads = function(){
	
	if(this.productPageConfig){

	if(!this.productPageConfig.wishlist_downloads){ SCC.productPageConfig.wishlist_downloads = 'both'; }
	if(!this.productPageConfig.wishlist_trigger_btn){ SCC.productPageConfig.wishlist_trigger_btn = 'side'; }


	 if(this.productPageConfig.wishlist_downloads =='disabled'){
		 jQuery('#sc-wishlist-download').hide();
		 jQuery('#sc-wishlist-pages-download').hide();			 
	 } 

	 if(this.productPageConfig.wishlist_downloads =='single'){
		jQuery('#sc-wishlist-pages-download').hide();			 
	} 

	if(this.productPageConfig.wishlist_downloads =='multi'){

		jQuery('#sc-wishlist-download').hide();	 
	} 

	if(this.productPageConfig.wishlist_trigger_btn == 'top' || this.productPageConfig.wishlist_trigger_btn == 'both' && !this.wishlist_trigger_btn_added){ 
		this.addWishlistTopButton();
	}

}

}

SCN.prototype.spaInit = function () {

//	console.log(SCC);
//	console.log(SCN);

	jQuery('#sc-inventory').removeAttr('uk-lightbox');

	let extraParams =[]
	let ep = '';


	if(this.filter.cq_type && this.filtersByType){
		//alert('test');
		
		extraParams.push('type='+this.filter.cq_type);
	}

	if(this.filter.cq_status){
		if(this.filter.cq_status.length > 0){
			extraParams.push('status='+this.filter.cq_status);
		}

	}
	if(this.filter.cq_special_view){
		if(this.filter.cq_special_view==1){
			extraParams.push('special_view=1');
		}

	}

	if(this.hideMaterials){
		if(this.hideMaterials.length > 0){
			extraParams.push('hideMaterials='+this.hideMaterials.join(','));
		}

	}

	

	if(extraParams.length >0){
		ep = extraParams.join('&');	
	}


	let filterValuesRestrictions ='';
if(this.filter && this.filterSelects){

if(Object.keys(SCC.filter).length > 0){
	filterValuesRestrictions += '&'+jQuery.param(SCC.filter);
}

}

console.log(this);
		if(this.reset_disable){
				this.hideResetBtn = true;
					setTimeout(function(){
					jQuery('#filter-reset').hide();
					},300);
			}
	let configURL = this.APIRoot + 'config/' + this.company+'?'+ep+filterValuesRestrictions;

	jQuery.get(configURL, function (d) {
		console.log(d);
		

		SCC.companyConfig = d;
	
		const filterData = JSON.parse(d.filters);

	
	
		if(filterData.options){
		
			
		
			if(filterData.options.reset_disable ){
			//	alert(filterData.options.reset_disable);
			
				if(filterData.options.reset_disable=="1"){ 
	//alert('options')
					this.hideResetBtn = true;
					setTimeout(function(){
					jQuery('#filter-reset').hide();
					},300);
					//alert('Reset Filters Disabled');
				}
			}
			
			}




		if(d.nl_restrictions){ SCC.companyConfig.nl_restrictions = JSON.parse(d.nl_restrictions);	}
		if (d.specials) {
			SCC.specials = {};
			let specialCSS = '';
			d.specials.forEach(function (special) {
				SCC.specials[special.ss_value.replace(' ','_')] = { bg: special.bg, color: special.color, name: special.name };
				specialCSS += `.special-${special.name.replace(' ','_')}{ color:${special.color } !important; background-color:${special.bg} !important;}`;
			});

	
			jQuery('<style type="text/css">' + specialCSS + '</style>').appendTo(jQuery('head'));
		}

		SCC.companyConfig.filters = JSON.parse(SCC.companyConfig.filters);
		SCC.productPageConfig = JSON.parse(d.productPage);
		if (SCC.productPageConfig.slab_dimensions) {
			SCC.dimensions = SCC.productPageConfig.slab_dimensions;
		}

		SCC.blankThumb = SCC.placeholderIMG;
		if(SCC.theme){
			if(SCC.theme == 'dark'){
				SCC.blankThumb = 'https://slabcloud.com/common/images/thumb-dark.svg';
			}
			if(SCC.theme == 'dark_reflections'){
				SCC.blankThumb = 'https://slabcloud.com/common/images/thumb-dark-reflection.jpg';
			}



		}

		if(SCC.columns_override){
			//columns_override
		SCC.productPageConfig.columns.xl = '1-'+SCC.columns_override;
			
			}

		


		SCC.addStyles(JSON.parse(d.productPage));



		SCC.addModals('body');
		SCC.addForms('body', d);
		if (SCC.companyConfig.filters) {
			if (SCC.companyConfig.filters.topFilters) {
				SCC.addFilters(SCC.companyConfig.filters.topFilters, '#sc-top-filter', false);
			}
			if (SCC.companyConfig.filters.sideFilters) {
				SCC.addFilters(SCC.companyConfig.filters.sideFilters, '#side-filters', true);

			} else {
				jQuery('li#sc-filter-sidebtn').hide();
			}

		} else {
			jQuery('li#sc-filter-sidebtn').hide();
		}
		jQuery('.sc-form').on('submit', function (e) {
			e.preventDefault();
			const form = jQuery(this);
			formID = form.parent().parent().attr('id');
			const endpoint = form.data('endpoint');

			if (scValidate(form)) {

				let data = new FormData(form[0]);
				data.append('company', SCC.company);
				console.log(data);
				console.log(data);
				SCC.showLoader();

				jQuery.ajax({
					url: 'https://slabcloud.com/api/v2/' + endpoint,
					type: 'POST',
					dataType: "JSON",
					data: data,
					processData: false,
					contentType: false,
					success: function (data, status) {
						SCC.hideLoader();
						UIkit.modal('#' + formID).hide();
						UIkit.notification({
							message: '<div class="form-notification"><span uk-icon="icon: check"></span>  ' + data + '</div>',
							timeout: 3000
						});
					},
					error: function (xhr, desc, err) { }
				});
			}
		});

		//	SCC.addModals("body");

		setTimeout(function () {
			SCC.getList();


			SCC.startListeners(jQuery);


			SCC.getList();
			SCC.updateWishlistDownloads();



		}, 1);

	

	});


};



SCN.prototype.staticInit = function () {


//	this.productPageConfig ={};
	let configURL = this.APIRoot + 'config/' + this.company;

	jQuery.get(configURL, function (d) {

		SCC.companyConfig = d;
		SCC.productPageConfig = JSON.parse(d.productPage);

	


		SCC.companyConfig.filters = JSON.parse(SCC.companyConfig.filters);
	

		SCC.addModals('body');
		SCC.addForms('body', d);

		if (SCC.companyConfig.filters.sideFilters) {
			SCC.addFilters(SCC.companyConfig.filters.sideFilters, '#side-filters', true)
		} else {
			jQuery('li#sc-filter-sidebtn').hide();
		}

		jQuery('.sc-form').on('submit', function (e) {
			e.preventDefault();
			const form = jQuery(this);
			formID = form.parent().parent().attr('id');
			const endpoint = form.data('endpoint');

			if (scValidate(form)) {

				let data = new FormData(form[0]);
				data.append('company', SCC.company);
				console.log(data)
				SCC.showLoader();

				jQuery.ajax({
					url: 'https://slabcloud.com/api/v2/' + endpoint,
					type: 'POST',
					dataType: "JSON",
					data: data,
					processData: false,
					contentType: false,
					success: function (data, status) {
						SCC.hideLoader();
						UIkit.modal('#' + formID).hide();
						UIkit.notification({
							message: '<div class="form-notification"><span uk-icon="icon: check"></span>  ' + data + '</div>',
							timeout: 3000
						});
					},
					error: function (xhr, desc, err) { }
				});
			}
		});



		setTimeout(function () {

		//	SCC.updateWishlistDownloads();
			SCC.startListeners(jQuery);
			if (SCC.pluginMode == 'hybrid') {
				detectP();
			}
		}, 10);




	});


};












SCN.prototype.getProduct = function (slug,material) {
	if(this.il){this.filter.il=true; }
	let mat='';
	if(material){
		mat='&mat='+material;
	}

	let url = this.APIRoot + 'product/' + this.company + '?slug=' + slug + '&' + this.params(this.filter).replace('?', '')+mat;
	jQuery.get(url, function (d) {
		SCC.generateProduct(d)
	});


}




SCN.prototype.generateInventory = function (data) {
	let config = this.productPageConfig;
	let html = '';

	if (data) {
		data.forEach((slab) => {

			let firstOverlay = '';
			let secondOverlay = '';
			let topTitle = '';
			let bottomTitle = '';
			let titleOverlay = '';
			let thumbBorder = '';
			let special = '';
			if (slab.special) {

				special = '<div class="special special-' + slab.special.replace(' ','_') + '">' + slab.special + '</div>';

			}
			if (slab.Special) {

				special = '<div class="special special-' + slab.special.replace(' ','_') + '">' + slab.special + '</div>';

			}
			if (config.thumbnail_border == 1) {
				thumbBorder = ' sc-border ';
			}
			if (config.titlePosition == 'top') {
				topTitle = '<div class="slab-title-container-top "> <h3>' + slab.Name + '</h3></div>';
			}
			if (config.titlePosition == 'bottom') {
				bottomTitle = '<div class="slab-title-container-top "> <h3>' + slab.Name + '</h3></div>';
			}
			if (config.titlePosition == 'overlay') {
				titleOverlay = '<div class="uk-transition-slide-top-small"><h3 class="uk-margin-remove sc-title-overlay">' + slab.Name + '</h3></div>';
			}
			if (config.first_hover_source) {
				firstOverlay = '<div class="uk-transition-slide-top-small"><h4 class="uk-margin-remove">' + config.first_hover_title + slab[config.first_hover_source] + '</h4></div>';
			}
			if (config.second_hover_source) {
				secondOverlay = '<div class="uk-transition-slide-top-small"><h4 class="uk-margin-remove">' + config.second_hover_title + slab[config.second_hover_source] + '</h4></div>';
			}

			//console.log(slab);
			let thumbnail = this.slabImageN(slab,false, true);
			

			if(slab.productImg){
console.log(slab.productImg);
thumbnail = this.slabImageRoot+'product/'+slab.productImg;

			}

			if (slab.texture && !this.ignorethumbTextures) {
				thumbnail = this.slabThumbs + slab.texture + '.jpg';
			}

		

			let showBlanks=false;


			if(SCC.extraParams){
				if(SCC.extraParams.showBlanks){
					showBlanks = true;
				}
			}

			if(slab.scColor){

				if(slab.scColor=='blank' && !showBlanks && !slab.texture ){

					thumbnail=this.blankThumb;
				//	console.log(this.theme);
				}
			}



			html += '<div data-name="' + slab.Name + '"  data-productname="' + slab.Name + '"  class=" sc-product sc-pointer uk-width-' + this.productPageConfig.columns.a + ' uk-width-' + this.productPageConfig.columns.s + '@s uk-width-' + this.productPageConfig.m + '@m uk-width-' + this.productPageConfig.columns.l + '@l   uk-width-' + this.productPageConfig.columns.xl + '@xl   uk-inline-clip uk-transition-toggle uk-light uk-grid-margin " >';
			html += '<div class="uk-inline-clip uk-transition-toggle  ">';

			//	html += '<div class="slab-title-container-top "> <h3>' + slab.Name + '</h3></div>';
			
			html += topTitle;
			html += '<a title="' + slab.Name + '" data-material="' + slab.Material + '" data-slug="' + slab.slug + '" class=" sc-product-link sc-name-link" href="' + this.generateURL(slab) + '">' + special;
			html += '<img alt="' + slab.Name + '"  data-src="' + thumbnail + '" class="sl-image ' + thumbBorder + '" src="'+this.blankThumb+'" uk-img /></a>';
			html += '<div class="uk-position-center sc-product-overlay">' + titleOverlay + firstOverlay + secondOverlay + '</div>';
			html += bottomTitle;
			html += '</div>';

			if(config.extra_properties){
				html +='<div class="sc-extra-props">';
				config.extra_properties.forEach(function(prop){

						if(prop.name !='none'){
					if(slab[prop.data]){
						if(slab[prop.data] !=0){
					html +='<div class="e-t '+slugify(prop.data)+'">'+prop.name+': '+slab[prop.data]+'</div>';
						}
					}
				}

				});
				

				html +='</div>';


			}
			
			html += '</div>';



		});

	}

	return html;
}


SCN.prototype.addStyles = function (pp) {
	let style = " .uk-button.sc-normal{background-color:" + pp.btn_normal_bg + " !important; } ";
	style += ".uk-button.sc-normal{color:" + pp.btn_normal_color + " !important; } ";
	style += ".uk-button.sc-accent{background-color:" + pp.btn_accent_bg + " !important; } ";
	style += ".uk-button.sc-accent{color:" + pp.btn_accent_color + " !important; } ";
	style += ".uk-button.sc-accent2{background-color:" + pp.btn_accent2_bg + " !important; } ";
	style += ".uk-button.sc-accent2{color:" + pp.btn_accent2_color + " !important; } ";

	jQuery('<style type="text/css">' + style + '</style>').appendTo(jQuery('head'));

}

SCN.prototype.slabButton = function (slab, button, company) {

//	console.log(button);


	let out = '';
	let color = "";
	if (button.color) {
		color = " sc-" + button.color + " ";
	}

	const subitems = {
		measure: '<li class="sz-atl sc-measure-btn" data-action="measure" data-slabid="' + slab.SlabID + '" ><span uk-icon="icon: ruler" class="uk-icon"></span> Measure</li>',
		bookmatch: '<li  class="sz-atl sc-bookmatch-btn" data-action="bookmatch" data-slabid="' + slab.SlabID + '" ><span uk-icon="icon: book-a" class="uk-icon"></span> Bookmatch </li>',
		inquire: '<li  class="sz-atl sc-slab-inquire-btn" data-action="inquire" data-slabid="' + slab.SlabID + '" ><span uk-icon="icon: comment" class="uk-icon"></span> Inquire</li>',
		ar: '<li  class="sz-atl sc-slab-inquire-btn" data-action="inquire" data-slabid="' + slab.SlabID + '" ><span uk-icon="icon: comment" class="uk-icon"></span> AR</li>',
		pdf: '<li  class="sz-atl" data-action="slab-pdf" data-slabid="' + slab.SlabID + '" ><a href="https://slabcloud.com/api/pdf/' + company + '?type=slab&slabID=' + slab.SlabID + '"  data-type="slab-pdf"><span uk-icon="icon: file-pdf" class="uk-icon"></span>PDF Download</a></li>'

	};



console.log('Button Type: ' + button.type);
	switch (button.type) {

		
		
		case 'pdf':
			let iconPDF = 'file-pdf';
			if(button.icon){
				iconPDF = button.icon;
			}
			out = '<a title="Download PDF" download  class="uk-button sc-slab-pdf-btn ' + color + ' sc-button-small " href="https://slabcloud.com/api/pdf/' + company + '?type=slab&slabID=' + slab.SlabID + '"><span uk-icon="icon:'+iconPDF+'" ratio: 1;"></span> ' + button.name + '</a>';
			break;

		case 'measure':
			let iconMeasure= 'ruler';
			if(button.icon){
				iconMeasure = button.icon;
			}
			out = '<button data-slabid="' + slab.SlabID + '"  title="Measure This Slab"   class="uk-button sc-measure-btn auk-visible@m sc-button-small  ' + color + '"><span uk-icon="icon:'+iconMeasure+'" ratio: 1;"></span> Measure</button>';
			break;

		case 'link':
			console.log('LINK');
			let newtab = "";
			if (button.newtab) {
				newtab = ' target="_blank" ';
			}
							let urlParams = [];
				let extraURL = '';
if (button.params) {
    const parts = button.params.split(',');
    const urlParams = [];
    
    if (parts.length > 0) {
        parts.forEach(part => {
            const splitPart = part.split('=');
            
            if (splitPart.length > 1) {
                const prop = splitPart[0];
                const val = splitPart[1];
                
                if (slab[val] !== undefined) {
                    urlParams.push(`${prop}=${encodeURIComponent(slab[val])}`);
                }
            }
        });
        
       extraURL = urlParams.length ? `?${urlParams.join('&')}` : '';
    }
}

			out = '<a  data-action="' + button.type + '" class="sz-atl uk-button  ' + color + ' sc-button-small" href="' + button.url + extraURL+ '" title="' + button.name + '" ' + newtab + '>'+button.name+'</a>';
			break;

		case 'bookmatch':
			out = '<button  data-slabid="' + slab.SlabID + '"  title="Bookmatch This Slab"   class="uk-button sc-bookmatch-btn auk-visible@m sc-button-small  ' + color + '"><span uk-icon="icon:book-a" ratio: 1;"></span> Bookmatch</button>';
			break;

		case 'wishlist':

			out = '<button data-slabid="' + slab.SlabID + '" class="uk-button sc-wishlist-btn auk-visible@m sc-button-small sc-cond-btn"><span title="Add to wishlist" class="sc-txt-passive" uk-icon="icon:plus-circle; ratio: 1;">  </span>  <span title="Remove from wishlist" class="sc-txt-active" uk-icon="icon:minus-circle; ratio: .9;"></span> Wishlist</button>';
			break;

		case 'ar':
			let iconAR = '3d';
			if(button.icon){
				iconAR = button.icon;
			}
			//	out = '<a title="View in Your Room"  target="_blank" class="uk-button sc-slab-pdf-btn ' + color + ' sc-button-small " href="https://slabcloud.com/tools/ar/?c=' + company + '&id=' + slab.SlabID + '"><span ></span> ' + button.name + '</a>';
			out = '<button data-slabid="' + slab.SlabID + '" class="uk-button sc-wishlist-btn auk-visible@m ' + color + ' sc-button-small sc-ar-btn"><span ></span><span uk-icon="icon:'+iconAR+'" ratio: 1.2;"></span> ' + button.name + '</button>';


			break;

		case 'inquire':
			let iconInquire = 'comment';
			if(button.icon){
				iconInquire = button.icon;
			}
			out = '<button  data-slabid="' + slab.SlabID + '"  title="Looking for information on more than one piece? Add them to your wish list."   class="uk-button uk-width-expand sc-slab-inquire-btn auk-visible@m sc-button-small  ' + color + '"><span uk-icon="icon:'+iconInquire+'; ratio: 1;"></span> ' + button.name + '</button>';
			break;

		case 'email':
			let iconEmail = 'email';
			if(button.icon){
				iconEmail = button.icon;
			}
			out = '<button  data-slabid="' + slab.SlabID + '"  title="Email this slab"   class="uk-button uk-width-expand sc-slab-email-btn auk-visible@m sc-button-small  ' + color + '"><span uk-icon="icon:'+iconEmail+'; ratio: 1;"></span> Email</button>';
			break;


		case 'tools':

			out = '<button  data-slabid="' + slab.SlabID + '"  title="Tools"   class="uk-button auk-visible@m sc-button-small  ' + color + '"><span uk-icon="chevron-down" ratio: 1;"></span> Tools</button>';

			out += '<div uk-dropdown="mode: click;" class="uk-dropdown"><ul class="uk-nav uk-dropdown-nav">';

			if (button.items.length > 0) {
				button.items.forEach((subitem) => {
					if (button.type == 'measure' && slab.UsableArea != null) {


					} else {
						out += subitems[subitem];
					}
				});
			}

			out += '</ul></div>';

			break;

		default:
			out = '';
			break;
	}


	if (button.type == 'measure' && slab.UsableArea == 0 && this.company.indexOf('_h_') === -1) {
		out = '';
	}

	return out;
}


SCN.prototype.productButton = function (button, texture) {


	let html = '';
	let buttons = {
		call: {
			action: "phoneclick",
			href: "tel:123",
			title: "Call Us",
			label: "CALL",
			icon: "phone"
		},
		share: {
			subitems: {
				copy: '<li class="sz-atl" data-action="sharelink"><div  class="sc-share" data-type="copy"><span uk-icon="icon: copy" class="uk-icon"></span> Copy the link</div></li>',
				facebook: '<li  class="sz-atl" data-action="sharefacebook"><div class="sc-share" data-type="facebook"><span uk-icon="icon: facebook" class="uk-icon"></span> Facebook</div></li>',
				pinterest: '<li  class="sz-atl" data-action="sharepinterest"><div class="sc-share" data-type="pinterest"><span uk-icon="icon: pinterest" class="uk-icon"></span> Pinterest</div></li>',
				houzz: '<li  class="sz-atl" data-action="sharehouzz"><div class="sc-share" data-type="houzz"><span uk-icon="icon: houzz" class="uk-icon"></span> Houzz</div></li>'
			}
		}
	};

	let color = "";
	if (button.color) {

		color = " sc-" + button.color + " ";
	}

	if (button.type) {
		let type = button.type;

		let btn = buttons[type];
		if (type != "share") {

			if (type == "link") {
				let newtab = "";
				if (button.newtab) {
					newtab = ' target="_blank" ';
				}
				let urlParams = [];
				let extraURL = '';
if (button.params) {
    const parts = button.params.split(',');
    const urlParams = [];
    
    if (parts.length > 0) {
        parts.forEach(part => {
            const splitPart = part.split('=');
            
            if (splitPart.length > 1) {
                const prop = splitPart[0];
                const val = splitPart[1];
                
                if (SCC.productData && SCC.productData[val] !== undefined) {
                    urlParams.push(`${prop}=${encodeURIComponent(SCC.productData[val])}`);
                }
            }
        });
        
       extraURL = urlParams.length ? `?${urlParams.join('&')}` : '';
    }
}

				html += '<a  data-action="' + type + '" class="sz-atl" href="' + button.url +extraURL+ '" title="' + button.name + '" ' + newtab + '>';
			}

			html += '<button class="uk-button ' + color + ' scpb-' + type + ' btn uk-width-1-1 uk-width-1-1@s"><span uk-icon="icon:' + button.icon + ';" class="uk-icon sc-right"></span>&nbsp;' + button.name + ' </button>';

			if (type == "link") {
				html += '</a>';
			}
		} else {

			//	html += '<div class="uk-inline uk-width-expanduk-width-auto@s"><div class="uk-button-group uk-width-1-1 uk-width-1-1@s uk-margin-small-top uk-first-column"><button class="uk-button uk-width-1-2">' + button.name + '</button>';
			//	html += ' <button class="uk-button uk-button-secondary uk-width-1-2" type="button" aria-expanded="false"><span uk-icon="icon:  triangle-down" class="uk-icon"><svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" data-svg="triangle-down"><polygon points="5 7 15 7 10 12"></polygon></svg></span></button></div>';
			html += '<button class="uk-button ' + color + ' scpb-' + type + ' btn uk-width-1-1 uk-width-1-1@s">  <span uk-icon="icon:' + button.icon + ';" class="uk-icon sc-right"></span>&nbsp;'+ button.name+'</button>';
			html += '<div uk-dropdown="mode: click; boundary: ! .uk-button-group; boundary-align: true;" class="uk-dropdown"><ul class="uk-nav uk-dropdown-nav">';

			if (button.items.length > 0) {

				//			console.log(button.items);

				button.items.forEach((subitem) => {
					if (buttons[type]['subitems'][subitem]) {
						html += buttons[type]['subitems'][subitem];
					}

				});


			}
			html += '</ul></div>';
		}

		let ignoreButton = false;
		if(this.productData.material){

			if(this.productData.material[0].toLowerCase()=='porcelain'){
				ignoreButton = true;

			}

		}

		if (["slab3d", "visualizer","3dedges"].indexOf(button.type) >= 0 && !texture) {

			html = '';
		}
		if(ignoreButton && button.type=="3dedges"){
			html = '';
		}

		console.log(this.productData);

	}


	return html;
}



SCN.prototype.generateSideButtons = function (data, texture) {

	let html = '';
	if (data.length > 0) {
		data.forEach((button) => {

			html += this.productButton(button, texture);
		});
	}
	return html;
}





SCN.prototype.slabProperties = function (slab, company, slabProperties) {

let dimensions ='actual';

if(SCC.productPageConfig){
	dimensions = SCC.productPageConfig.slab_dimensions;
}
	


	let materialLnk = '';
	let nameLnk = '';
	let typeLnk = '';
	if (slab.Material && slab.Material.length > 0) {
		materialLnk = '/' + slugify(slab.Material);
	}
	
	if (slab.Type && slab.Type.length > 0) {
		typeLnk = '/' + slugify(slab.Type);
	}
	if (slab.Name.length > 0) {
		nameLnk = '/' + slugify(slab.Name);
	}


	let slabLink = '<a class="slab-link" href="https://slabzone.com/slab/' + company + '/' + slugify(slab.SlabID) + nameLnk + materialLnk + typeLnk + '" title="View this Slab"> <span class="primary-info">Item #: ' + slab.InventoryID + ' ' + slab.Name + '</span></a>';
	slabLink = '<span class="primary-info">Item #: ' + slab.InventoryID + ' ' + slab.Name + '</span>';
	let out = '';


	out += '<div class="sc-slab-specs">';
	out += slabLink;

	if (slabProperties) {
		slabProperties.forEach((property) => {

			let prefix = '';
			if (property.prefix) {
				prefix = property.prefix;
			}
			let suffix = '';
			if (property.suffix) {
				suffix = property.suffix;
			}

			if (property.data == 'Dimensions') {
				squareArea = '';
				if (slab.UsableArea > 1) {
					squareArea = this.sqM2sqF(slab.UsableArea) + 'ft<sup>2</sup>';
				}

if(SCC.productPageConfig.units){
	if(	SCC.productPageConfig.units =='metric'){
squareArea = Math.round(slab.UsableArea*100)/100 + 'm<sup>2</sup>';

	}
}



				let htmlDimensions = '<div class="slab-spec-line"> ' + property.name + '<span class="slab-value">' + slabSizes(slab,dimensions) +'  ' + squareArea + '</span></div>';
if(SCC.productPageConfig.units){
	if(	SCC.productPageConfig.units =='metric'){

 htmlDimensions = '<div class="slab-spec-line"> ' + property.name + '<span class="slab-value">' + this.slabLength(slab) + 'mm x ' + this.slabWidth(slab) + 'mm  ' + squareArea + '</span></div>';
}
}

				out += htmlDimensions;

			//	out += '<div class="slab-spec-line"> ' + property.name + '<span class="slab-value">' + this.slabLength(slab) + '&ldquo; x ' + this.slabWidth(slab) + '&ldquo;  ' + squareArea + '</span></div>';



			} else if (property.data == 'DimensionsAll') {

				squareArea = '';
				if (slab.UsableArea > 1) {
					squareArea = this.sqM2sqF(slab.UsableArea) + 'ft<sup>2</sup>';
				}

				let allDimensions = [];
				
			//	let a=0,b=0,c=0,d=0,e=0,f=0;
			
				if(slab.UsableA>0){ allDimensions.push(slab.UsableA+'&ldquo;');  }
				if(slab.UsableB>0 && !allDimensions.includes(slab.UsableB+'&ldquo;')){ allDimensions.push(slab.UsableB+'&ldquo;'); }
				if(slab.UsableC>0 && !allDimensions.includes(slab.UsableC+'&ldquo;')){ allDimensions.push(slab.UsableC+'&ldquo;'); }
				if(slab.UsableD>0 && !allDimensions.includes(slab.UsableD+'&ldquo;')){ allDimensions.push(slab.UsableD+'&ldquo;'); }
				if(slab.UsableE>0 && !allDimensions.includes(slab.UsableE+'&ldquo;')){ allDimensions.push(slab.UsableE+'&ldquo;'); }
				if(slab.UsableF>0  && !allDimensions.includes(slab.UsableF+'&ldquo;')){ allDimensions.push(slab.UsableF+'&ldquo;'); }			

				let htmlDimensions = '<div class="slab-spec-line"> ' + property.name + '<span class="slab-value">';


				if(slab.UsableE>0 && slab.UsableF>0){

					htmlDimensions += slab.UsableA+' X '+slab.UsableF+' | '+slab.UsableC+' X '+slab.UsableD;


				}else{
					htmlDimensions +=allDimensions.join(' x ')+' '+squareArea+'</span>';


				}






				htmlDimensions +='</div>';
				out += htmlDimensions;
				
				



			}else{

				let ignoreProperty = false;

				if(this.hideSlabProperties){
					if(this.hideSlabProperties.includes(property.data)){
						ignoreProperty = true;
					}


				}


				if(slab[property.data] !=0 && slab[property.data] !=null && !ignoreProperty){
				out += '<div class="slab-spec-line" data-name="'+property.name+'">' + property.name + ' <span data-'+property.name+'="'+slab[property.data]+'" class="slab-value">' +prefix+slab[property.data] +suffix+ '</span></div>';
				}
			}
		});
	}

	out += '</div>';


	return out;
}

SCN.prototype.productProperty = function (property, data) {

	let out = '';
	if (property) {
		let pv = '';

		if (property.type == "product_property") {

			const propertyValue = data[property.data];
			if (Array.isArray(propertyValue)) {
				pv = propertyValue.join(', ');
			} else
				if (typeof propertyValue === 'object') {
					pv = Object.values(propertyValue).join(', ');
				} else {

					pv = propertyValue;
				}
			if (property.display_empty == 1 || (pv.length > 0)) {
				//console.log(pv)
				if(pv !="0"){
				out = '<div class="uk-width-1-3 uk-width-1-3@s sc-spec-l">' + property.name + '</div><div class="sc-accent-1 sc-spec-r uk-width-1-2 uk-width-2-3s">' + pv + '</div>';
				}
			}
		}
	}
	return out;
}





SCN.prototype.slabLine = function (slab,texture) {
	
	const company = this.company;
	const productPageConfig = JSON.parse(this.companyConfig.productPage);
	const slabProperties = productPageConfig.slab_properties;
	const slabButtons = productPageConfig.slab_buttons;

	const slabImageRoot = this.slabImageRoot;
	let slabList = '';
	let materialLnk = '';
	let nameLnk = '';
	let typeLnk = '';
	if (slab.Material && slab.Material.length > 0) {
		materialLnk = '/' + slugify(slab.Material);
	}
	
	if (slab.Type && slab.Type.length > 0) {
		typeLnk = '/' + slugify(slab.Type);
	}
	if (slab.Name.length > 0) {
		nameLnk = '/' + slugify(slab.Name);
	}

	//	$slabLink = '<a class="slab-link" href="https://slabzone.com/slab/' . $company . '/' . $this->slugify($slab['SlabID']) . $nameLnk . $materialLnk . $typeLnk . '" title="View this Slab"> <span class="primary-info">Item #: ' . $slab['InventoryID'] . ' ' . $slab['Name'] . '</span></a>';
	let slabLink = '';
	squareArea = '';
	if (slab.UsableArea > 1) {
		squareArea = this.sqM2sqF(slab.UsableArea) + 'ft<sup>2</sup>';
	}

	let special = '';
	let specialCaption =''; 
	if(this.companyConfig.ss_special_property){
		let slabSpecial = slab[this.companyConfig.ss_special_property];
		if( slabSpecial){

			console.log(slab[this.companyConfig.ss_special_property]);

			special = '<div class="special special-' + slabSpecial.replace(' ','_') + '">' + slabSpecial + '</div>';
		}
		

	}

	if(this.companyConfig.specials){
		this.companyConfig.specials.forEach(function(sp){

if(slab[sp.ss_property] == sp.ss_value){
	special = '<div class="sc-special" style="color:'+sp.color+'; background-color:'+sp.bg+';">' + sp.name + '</div>';
	specialCaption = "<div class='sc-special special-caption' style='color:"+sp.color+"; background-color:"+sp.bg+";'>" + sp.name + "</div>";
}


		});
	}




	let caption = "<div class='sc-lightbox-specs'  data-inventoryid='" + slab.InventoryID + "' data-slabid='" + slab.SlabID + "'> <h4>" + slab.Name + "( Item #: " + slab.InventoryID + " )</h4><span class='sc-lightbox-dimensions'>" + this.slabLength(slab) + '&ldquo; x ' + this.slabWidth(slab) + "&ldquo;   " + squareArea + "</span></div>";
	caption += specialCaption;
	caption += "<div class='caption-tools'>";
	caption += "<button data-slabid='" + slab.SlabID + "' title='Measure This Slab' class='uk-button sc-measure-btn auk-visible@m sc-button-small   sc-normal '><span uk-icon='icon:ruler; ratio:1;' class='uk-icon'></span> Measure</button>";
	caption += "<button data-slabid='" + slab.SlabID + "' title='Measure This Slab' class='uk-button sc-measure-btn auk-visible@m sc-button-small   sc-normal '><span uk-icon='icon:book-a; ratio:1;' class='uk-icon'></span> Bookmatch</button>";
	caption += "<button data-slabid='" + slab.SlabID + "' title='Measure This Slab' class='uk-button sc-measure-btn auk-visible@m sc-button-small   sc-normal '><span uk-icon='icon:3d; ratio:1;' class='uk-icon'></span> Visualize</button>";
	caption += "<button data-slabid='" + slab.SlabID + "' title='Measure This Slab' class='uk-button sc-measure-btn auk-visible@m sc-button-small   sc-normal '><span uk-icon='icon:3d; ratio:1;' class='uk-icon'></span> 3D View</button>";

	caption += "<button data-slabid='" + slab.SlabID + "' class='uk-button sc-wishlist-btn auk-visible@m sc-button-small sc-cond-btn sc-normal'><span title='Add to wishlist' class='sc-txt-passive uk-icon' uk-icon='icon:plus-circle; ratio: 1;'> </span>  <span title='Remove from wishlist' class='sc-txt-active uk-icon' uk-icon='icon:minus-circle; ratio: .9;'></span> Wishlist</button>";
	caption += "<button data-slabid='" + slab.SlabID + "' title='View slab details' class='uk-button uk-width-expand sc-slab-inquire-btn auk-visible@m sc-button-small   sc-accent '><span uk-icon='icon:comment; ratio: 1;' class='uk-icon'></span> Inquire</button>";
	
	caption += "</div>"


	

let slabThumb = this.slabImageN(slab, true, true);
let stockPhotoLabel = '';

if(slab.scColor){
	if(slab.scColor=='blank'){

		slabThumb=this.blankThumb;

		if(texture){
			 stockPhotoLabel = '<div class="stock-slab-photo">Stock Photo</div>';
	slabThumb = slabThumb = 'https://slabcloud.com/scdata/textures/600/'+texture+'.jpg';
		}
	}
}

	let fullSlabImg =  this.slabImageN(slab, false, false);
	let slabButtonAlign = '';
	if(productPageConfig.slab_btn_align){
slabButtonAlign = 'sc-btn-align-'+productPageConfig.slab_btn_align;
	}
	

	slabList += '  <div class="sc-slab-item uk-grid-small" data-slabid="' + slab.SlabID + '" uk-grid >';
	slabList += '<div class="uk-width-auto@m uk-width-1-2 uk-width-1-3@s sc-slab-thumb-div">' + slabLink + '  <div class="sc-fav-thumb uk-inline" ><a data-slabid="' + slab.SlabID + '" class="sz-sl" data-caption="' + caption + '" href="' + fullSlabImg+'">' + special +stockPhotoLabel+ '<img alt="' + slab.Name + ' ' + slab.Material + '" data-slabid="' + slab.SlabID + '" class="sc-slab-thumb slab-lighbox-itm" src="'+this.blankThumb+'" data-src="' + slabThumb+'" uk-img><noscript><img  src="' + slabThumb+'" alt="' + slab.Name + ' ' + slab.Material + '" /> </noscript></a></div> </div>';
	slabList += '<div class="uk-width-auto@m uk-width-1-2 uk-width-2-3@s">';
	slabList += this.slabProperties(slab, company, slabProperties);
	slabList += '</div><div class="uk-width-expand sc-no-top">';
	slabList += ' <ul class="uk-iconnav sc-slab-action '+slabButtonAlign+'"><li  data-inventoryid="' + slab.InventoryID + '" data-company="' + company + '" data-slabid="' + slab.SlabID + '">';


	if (slabButtons.length > 0) {
		slabButtons.forEach((button) => {
		
			slabList += this.slabButton(slab, button, company);
		});
	}

	slabList += '</li></ul></div></div>  ';
	//console.log(slabList);

	return slabList;
}

SCN.prototype.createPalette = function (data) {

	var html = '';
	if (data.length > 0) {
		for (i = 0; i < data.length; i++) {
			var item = data[i];
			var rgb = item.join(',');
			html += '<div class="palette" data-color=' + rgb + ' item style="background-color: rgb(' + rgb + ');" ></div>';
		}
	}
	return html;


}

/* --- FILTERS --- */
SCN.prototype.customFilter = function (data, items, sideFilter) {
	//console.log(data);

	let dependents = '';
	if (data.dependents) {
		dependents = ' data-dependents="'+data.dependents+'" ';
	}


	if (data.custom_filter_items) {
		let custom_filter_items = data.custom_filter_items.split(',');
		items = [];
		custom_filter_items.forEach(function (customItem) {
			items.push(customItem.split('>'));
		});
	}

	let prefix = '';
	if (data.prefix) {
		prefix = data.prefix;
	}
	let suffix = '';
	if (data.suffix) {
		suffix = data.suffix;
	}

	let html = '';
	let width = 'uk-width-1-2 uk-width-1-3@m uk-width-1-6@l';
	if (data.isFullWidth || sideFilter) {
		width = 'uk-width-1-1';
	}

	html += '<div class="' + width + ' sc-filter-cell"><select  '+dependents+'data-source="' + data.source + '" class="uk-select sc-' + data.name.toLowerCase() + '-select sc-resetable sc-custom_filter">';

	if (data.default) {
		if(data.default !='none'){
		html += '<option value="">' + data.default + '</option>';
		}
	}

	if (items.length > 0) {
		items.forEach((item) => {
			let selectedValue = '';

			let name = item;
			let value = item;
			if (Array.isArray(item)) {
				name = item[0];
				value = item[0];
				if (item[1]) {
					name = item[1];
				}
			}

			if (this.filter['cq_' + data.source.toLowerCase()]) {
				if (this.filter['cq_' + data.source.toLowerCase()] == value) {

					selectedValue = 'selected';
				}

			}

			html += '<option ' + selectedValue + ' value="' + value + '">' + prefix + name + suffix + '</option>';
		});

	}

	html += '</select></div>';
	return html;
}

SCN.prototype.searchFilter = function (filter, sideFilter) {
	let css = 'uk-width-1-2 uk-width-1-3@m uk-width-1-6@l';
	if (sideFilter) {
		css = 'uk-width-1-1';
	}
	let html = '<div class="' + css + '">';
	html += '<div class="uk-inline sc-search-group "> <span class="uk-form-icon uk-form-icon-flip uk-icon sc-search-icon" uk-icon="search"></span><input  placeholder="' + filter.default + '" class="uk-input sc-search sc-resetable" type="text"> </div>';
	html += '</div>';
	return html;
}


SCN.prototype.dimensionsFilter = function (filter) {

	let dimensionSuffix = '';
	//dimensionSuffix = '(in)';


	let css = 'uk-width-1-1 uk-width-1-6@l';
	let html = '<div class="' + css + '">';
	html += '<div class="uk-grid-small dimensions-grid uk-grid" uk-grid=""><input  class="sc-min-length sc-resetable uk-input uk-width-1-2 uk-first-column" type="number" min="10" step="1" max="150" placeholder="Min. Length'+dimensionSuffix+'">';
	html += '<input class="sc-min-width uk-input uk-width-expand sc-resetable" type="number" min="10" step="1" max="100"  placeholder="Min. Width'+dimensionSuffix+'"></div>';
	html += '</div>';
	return html;
}

SCN.prototype.colorFilter = function (data) {

	let colors = data.colors;
	let colorSrc = '';
	if (data.custom_color_src) {
		if (data.custom_color_src.length > 0) {
			colorSrc = 'data-color-src="' + data.custom_color_src + '"';
		}
	}
	let css = 'uk-width-auto sc-color-selector';
	let html = '<div ' + colorSrc + ' class="' + css + '">';
	if (colors.length > 0) {
		colors.forEach((color) => {
			html += '<div  data-color="' + color + '" class="' + color + ' sc-pointer  color-select sc-filter-color-' + color + '" title="' + color + ' Colors"><span uk-icon="icon: check"></div>';
		});

	}
	html += '</div>';
	return html;

}

SCN.prototype.filterResetBtn = function () {
	let html = '<div class="uk-width-auto uk-width-auto@s">';
	html += '<button id="filter-reset" class="uk-button uk-float-right uk-button-default">RESET</button>';
	html += '</div>';
	return html;
}


SCN.prototype.addFilters = function (filters, el, sideFilter) {
	console.log(this);
if(!this.options.hideFilterBar){

	let out = '';
	if (filters.length > 0) {
		filters.forEach((filter) => {

			let ignoreFilter = false;

			if (this.hideFilters) {
				if (this.hideFilters.includes(filter.source)) {
					ignoreFilter = true;
				}
			}


		if(!ignoreFilter){

			if (filter.type == "select") {

				const filterValues = this.companyConfig.filter_values;

				out += this.customFilter(filter, filterValues[filter.source], sideFilter);
			}

			if (filter.type == "search") {
				out += this.searchFilter(filter, sideFilter);
			}

			if (filter.type == "dimensions") {
				out += this.dimensionsFilter(filter);
			}


			if (filter.type == "color") {
				out += this.colorFilter(filter);
			}
		}


		});
		if (!sideFilter) {
			if(!this.hideResetBtn){
			out += this.filterResetBtn();
			}
		}
		jQuery(el).html(out);

	}
}


}







/* --- END OF FILTERS --- */


SCN.prototype.generateProduct = function (data) {
	this.productData = data;
	let html = '';
	let slabTexture = false;
console.log(data);



	const companyConfig = this.companyConfig;



	if (companyConfig) {

		const productPageConfig = JSON.parse(companyConfig.productPage);
		const side_buttons = productPageConfig.side_buttons;

		//	console.log(side_buttons);

		if (data) {
			let texture = data.texture;
			if (texture) {
				console.log(texture);
				slabTexture = texture[0];
			}
			let name = data.name;
			let material = data.material;
			let thickness = data.thickness;
			let productIMG =  this.placeholderIMG;
			console.log(data.slabs[0].scColor );

			data.slabs.forEach(function(slab){
				if(slab.scColor !='blank'){
					//		alert('non-blank');
						productIMG = SCC.slabImageN(slab, false, false);
						}

			});
		
			if(this.ignoreImageCase){

			//	productIMG = this.slabImageRoot + data.slabs[0].SlabID+ '.jpg';
			}


			if (texture && !this.disableProductIMG) {
				//			console.log(texture);
				productIMG = this.textures+'1024/' + texture[0] + '.jpg';
			}
			if(data.slabs[0].productImg){
			productIMG = this.slabImageRoot+'product/'+data.slabs[0].productImg;
			}
			//		console.log(productIMG);

			if (!this.kioskMode) {
				let palette = '';
				let buttonAlignement = '';
				if(productPageConfig.product_btn_align){
			buttonAlignement = 'sc-btn-align-'+productPageConfig.product_btn_align;

				}
				if (data.palette && productPageConfig.show_palette == 'true') {

					palette = '<div class="colorpalette">' + this.createPalette(data.palette) + '</div>';

				}

				html += '<div class="uk-container uk-container-large product-detail-section">';
				html += '<button class="uk-modal-close-full uk-close-large sc-detail-close" type="button" uk-close></button>';
				html += '<h1 id="sc-pp-title">' + name + '</h1>';
				html += '<div class="uk-grid-collapse uk-child-width-1-2@l uk-grid-small uk-grid" uk-grid="">';
				html += '<div class="uk-width-1-2@l">';
				html += '<div id="full-product-img" class="sc-ppage-img-container">';
				html += '<div class="uk-height-medium uk-flex uk-flex-center uk-flex-middle uk-background-cover uk-light sz-product-img" data-src="' + productIMG + '" uk-img>';

				html += '<img class="sz-fi" alt="' + name + ' ' + material + ' Slabs" src="' + productIMG + '">';
				html += '</div>' + palette + '</div></div>';

				html += '<div class="uk-width-1-2@l">';
				html += '<div class="sc-pp-right">';
				html += '<div uk-grid="" class="uk-grid">';
				html += '<div id="product-fields" class="uk-width-1-1 uk-width-2-3@s sc-specs-wrap ">';
				html += '<div class="sc-spec uk-grid-small uk-grid" uk-grid="">';



				if (productPageConfig.product_properties.length > 0) {
					productPageConfig.product_properties.forEach((pr) => {
						html += this.productProperty(pr, data);
					});
				}




				html += '</div></div>';
				html += '<div class="uk-width-1-1 uk-width-1-3@s">';
				html += '<div uk-margin="" class="'+buttonAlignement+'" id="sc-product-buttons" data-slug="' + data.slug + '" data-texture="' + texture + '">';
				html += this.generateSideButtons(side_buttons, texture);

				html += '</div> </div>';
				html += '</div></div></div></div></div>';
			}


			html += '<div id="slablist" class="uk-container" uk-lightbox="animation: slide; toggle: .sz-sl;">';


			let sortedSlabs = [];
			let sortedRemnants = [];
			let sortedOthers = [];
			let grouping = 'Lot';
			let group_title = "A-Frame"

			let sortByType = true;
			if (data.slabs.length > 0) {

				if (sortByType) {
					data.slabs.forEach((slab) => {

						if (slab.Type == 'Slab' || slab.Type == 'Full Slab') {
							sortedSlabs.push(slab);
						} else
							if (slab.Type == 'Remnant') {
								sortedRemnants.push(slab);
							} else {
								sortedOthers.push(slab);
							}
					});

				} else {
					sortedSlabs = data.slabs;

				}

			}




			const company = this.company;
			const slabProperties = productPageConfig.slab_properties;
			
			if( productPageConfig.preslab_text && !SCC.il){
				html += productPageConfig.preslab_text;
			}

				if(!productPageConfig.typegrouping){
			if (sortedSlabs.length > 0) {


				html += '<div class="uk-container sc-slabs-list-title"><h2 class="uk-heading-line uk-text-center"><span>AVAILABLE SLABS</span></h2></div>';

				//sortedSlabs.forEach((slb) => {
				//	html += this.slabLine(slb);
				html += this.groupSlabs(sortedSlabs,slabTexture);
				//});
			}

			if (sortedRemnants.length > 0) {
				html += '<div class="uk-container sc-slabs-list-title"><h2 class="uk-heading-line uk-text-center"><span>AVAILABLE REMNANTS</span></h2></div>';

				//	sortedRemnants.forEach((slb) => {
				//		html += this.slabLine(slb);
				//		});

				html += this.groupSlabs(sortedRemnants,slabTexture);
			}
			if (sortedOthers.length > 0) {
				html += '<div class="uk-container sc-slabs-list-title"><h2 class="uk-heading-line uk-text-center"><span>AVAILABLE OTHERS</span></h2></div>';

				/*
				sortedOthers.forEach((slb) => {
					html += this.slabLine(slb);
				});

				*/
				html += this.groupSlabs(sortedOthers,slabTexture);
			}

		}else{

			html += this.groupSlabs(data.slabs,slabTexture);
		}




			html += '</div>';
			//print_r($data['slabs']);





			/*
			$html .='<div class="uk-container uk-container-large product-detail-section">';					
			$html .='<h1 id="sc-pp-title">'.$name.'</h1>';
			$html .='<div class="uk-grid-collapse uk-child-width-1-2@l uk-grid-small uk-grid" uk-grid="">';
			$html .= '<div class="uk-width-1-2@l"><div id="full-product-img" class="sc-ppage-img-container">';
			$html .= '<div class="uk-height-medium uk-flex uk-flex-center uk-flex-middle uk-background-cover uk-light sz-product-img" data-src="'.$texture.'>" uk-img>';
			$html .= '<img class="sz-fi" alt="'.$name.' '. $material.' Slabs" src="'.$texture.'">';
			$html .= '</div></div>	';

*/
		}
	}
	//console.log(html);
	jQuery('#sc-product-page').html(html);

	document.title = data.name + ' ' + data.material + ' Countertops';
	if (this.kioskMode) {
		UIkit.lightbox('#slablist').show(0);

		UIkit.util.on(document, 'itemshown', '.uk-lightbox', function (e, item) {
			SCC.lightboxToggle();
			SCC.startListeners(jQuery);
			//SCC.whishlistButtons();	
		});

	} else {
		UIkit.modal('#sc-product-page').show();
		//	SCC.startListeners(jQuery);
	}

	UIkit.util.on(document, 'itemshown', '.uk-lightbox', function (e, item) {

		if(SCC.isZoomAvailable){

	SCC.handleZoom();

	}


	});



	SCC.startListeners(jQuery);
	//	return html;
}

SCN.prototype.groupSlabs = function (slabs,texture) {
	console.log(texture);

	this.sortList(slabs, 'InventoryID', 'asc');
	const companyConfig = JSON.parse(this.companyConfig.productPage);

	let slabList = '';
	let slabGroup = {};
	if (slabs.length > 0) {
		for (i = 0; i < slabs.length; i++) {
			var slab = slabs[i];
			if (companyConfig.grouping) {


				if (slab[companyConfig.grouping]) {
					if (typeof slabGroup[slab[companyConfig.grouping]] === 'undefined') {
						slabGroup[slab[companyConfig.grouping]] = [];
					}
					slabGroup[slab[companyConfig.grouping]].push(slab);

				} else {
					if (typeof slabGroup.Other === 'undefined') {
						slabGroup.Other = [];
					}
					slabGroup.Other.push(slab);
				}

			} else {
				slabList += this.slabLine(slab,texture);
			}
		}
	}

	for (var k in slabGroup) {
		let groupName = 'Lot';
		if (companyConfig.group_title) {
			groupName = companyConfig.group_title;
		}
		let slabsG = slabGroup[k];
		slabList += '<div class="slab-lot-label">' + groupName + ': ' + k + '</div>';
		for (s = 0; s < slabsG.length; s++) {
			slabList += this.slabLine(slabsG[s],texture);
		}

	}

	if(this.companyConfig.nl_restrictions && !this.il){
if(this.companyConfig.nl_restrictions.max_slabs){

	slabList +='<div class="slab_limit">Please log in for full inventory</div>';
}

	}


	return slabList;
}


SCN.prototype.lightboxToggle = function () {
	jQuery('li.uk-active').unbind().click(function () {
		let element = jQuery(this).parent().parent();
		if (element.hasClass('sca')) {
			element.removeClass('sca');
		} else {
			element.addClass('sca');
		}
	});
}


function wishlistHasNotes(item,id) {
//	return item.id === id;
  }


  SCN.prototype.getStoredNotes = function(){

	let notes = null;
	const wishlistStorage = 'sc_wishlist_' + this.company;
	let storedData = localStorage.getItem(wishlistStorage);
	if(storedData){
	notes=	JSON.parse(storedData);
	}
return notes;

  } 

SCN.prototype.getSlabNotes = function(slabs){
let slabNotes = [];
if (slabs != null) {
	if (slabs.length > 0) {
		const storedData = this.getStoredNotes();
		if(storedData){

			console.log(storedData);
		slabs.forEach(function(slab){

			let storedNote = storedData.find(element => element.id == slab);
			if(storedNote){
				slabNotes.push(storedNote.text);
			}else{					
				slabNotes.push('_');
			}

		});
			}




	}
}

return slabNotes;

}


SCN.prototype.updateWishList = function () {


	var wishlist = '';
	
	var totalSqFt = 0;
	var totalSlabs = 0;
	var slabs = this.getWishList();
	if (slabs != null) {
		if (slabs.length > 0) {
			

const wishlistNotes = this.getSlabNotes(slabs);



				let notesUrl = '';
				if(wishlistNotes.length>0){
					//notesUrl = '&notes='+wishlistNotes.join(',').replace('&','%26');
					//notesUrl = '&notes='+encodeURIComponent(wishlistNotes.join(',').replace(new RegExp('&', 'g'), '%26'));
					notesUrl = '&notes='+encodeURIComponent(wishlistNotes.join('|'));
					
				}

			var slbs = slabs;
			jQuery('.pdf-btn').attr('href', 'https://slabcloud.com/api/v2/wishlistpdf/' + this.company + '?slabs=' + slabs.join(',')+notesUrl);
			jQuery('.pdf-pages-btn').attr('href', 'https://slabcloud.com/api/v2/wishlisttearsheets/' + this.company + '?slabs=' + slabs.join(',')+notesUrl);

			//	jQuery.get('https://slabcloud.com/api/wishlist/' + this.company + '?slabs=' + slbs.join(','),'KOROPUXA', function (d) {

		//	jQuery.ajax({
		//		url: 'https://slabcloud.com/api/wishlist/' + this.company + '?slabs=' + slbs.join(','),
		//		SCClass: this,
		//		success: function (d) {

jQuery.get('https://slabcloud.com/api/wishlist/' + this.company + '?slabs=' + slbs.join(','),function(d){

					var wishlist = '';
					for (let i = 0; i < slabs.length; i++) {
									


						var slab = slabs[i];
						if (slab != null) {



							var detail = d[slab];
							if (detail) {
let slabNoteHTML = '';
 let storedData = SCC.getStoredNotes();
if(storedData){

								let slabNote = storedData.find(element => element.id == slab);
if(slabNote){

console.log(slabNote.text);

slabNoteHTML = '<div class="slab-note">'+slabNote.text+'</div>';

}

}

								totalSqFt = totalSqFt + parseFloat(detail.UsableArea);
								wishlist += '<div class="sc-fav-item uk-grid-small" uk-grid data-slabid="' + slab + '"><div class="uk-width-1-4@m uk-width-1-3"><div class="sc-fav-thumb">';
								wishlist += '<a href="' + SCC.slabImage(slab,null,false) + '"><img src="'+SCC.placeholderIMG+'" data-src="' + SCC.slabImage(slab, true) + '" uk-img></a></div> </div>';
								wishlist += '<div class="uk-width-3-4@m uk-width-2-3">  <div class="sc-fav-title">' + detail.Name + '<br><span class="sc-fav-material">Material: ' + detail.Material + '</span></div></div><div class="uk-width-5-6 sc-no-top">';
								wishlist += '<div class="sc-fav-specs"><span class="sc-wishlist-slabid">ID: ' + detail.InventoryID + '</span>    <span class="sc-wishlist-specs">' + SCC.slabLength(detail) + '" x ' + SCC.slabWidth(detail) + '"  ' + SCC.sqM2sqF(detail.UsableArea) + ' ft<sup>2</sup></span></div> </div><div class="uk-width-1-6 sc-no-top"><div class="sc-fav-delete sc-pointer" uk-icon="icon: trash" ></div></div>'+slabNoteHTML+'</div>';
								//wishlist +=slabNoteHTML;
								totalSlabs++;

							}

						}
					}
					var sum = '<div class="sc-wishlist-summary">Total: ' + totalSlabs + ' slabs   ' + SCC.sqM2sqF(totalSqFt) + ' ft<sup>2</sup></div>';
					jQuery('#sc-wishlist').html(wishlist + sum);
					jQuery('.sc-wishlist-toggle').addClass('active');
				
					
					jQuery('.sc-wishlist-toggle').attr('title', totalSlabs + ' slabs');


					SCC.wishListActions();





				}
			);


			jQuery('#sc-wishlist-clear').show();
			jQuery('#sc-wishlist-download').show();
			jQuery('.wishlist-inquiry-btn').show();

SCC.updateWishlistDownloads();

			jQuery('#sc-wishlist-pages-download').show();

		}
	} else {
		jQuery('#sc-wishlist-clear').hide();
		jQuery('.wishlist-inquiry-btn').hide();
		jQuery('#sc-wishlist-download').hide();
		jQuery('#sc-wishlist-pages-download').hide();
		jQuery('.sc-wishlist-toggle').removeClass('active');
		jQuery('.sc-wishlist-toggle').attr('title', '');
		jQuery('#sc-wishlist').html('<div class="sc-empty-wishlist">Your Wish List is empty</div>');
	}





}


SCN.prototype.whishlistButtons = function () {
	jQuery('.sc-wishlist-btn').unbind().click(function () {

let currentButton = jQuery(this); 		
		var slabID = 	currentButton.data('slabid');

		if (	currentButton.hasClass('active')) {
			SCC.slabFav('remove', slabID);
			currentButton.removeClass('active');
			SCC.wishlistNotification(slabID, 'remove');
			SCC.updateWishList();
		} else {

if(SCC.productPageConfig.wishlist_notes && SCC.productPageConfig.wishlist_notes !="false"){

	let isRequired = false;
	if(SCC.productPageConfig.wishlist_notes=='required'){
		isRequired = true;
	}

	scPrompt('Slab Notes',SCC.productPageConfig.wishlist_notes_msg,isRequired,function(text){
if(text.length>0){
let addData = {"id":slabID,"text":text};
SCC.wishlistAdd(addData);


/*
	jQuery.post('https://slabcloud.com/api/v2/wishlist/add/'+SCC.company,addData,function(d){
console(d);

	});
*/	
}
		SCC.slabFav('add', slabID);
		currentButton.addClass('active');
		SCC.wishlistNotification(slabID, 'add');
		SCC.updateWishList();

	})

//	let note = prompt(SCC.productPageConfig.wishlist_notes_msg);
}else{

			SCC.slabFav('add', slabID);
			currentButton.addClass('active');
			SCC.wishlistNotification(slabID, 'add');
			SCC.updateWishList();
}

			

			
		}

	});


}

SCN.prototype.generateMatchedColors = function (data) {
	let html = '';
	for (i = 0; i < data.matched.length; i++) {
		let color = data.matched[i];
		html += '<div class="color-item ' + this.textColor(color.rgb) + '" style="background-color:' + color.hex + ';" >' + color.name + '<br>' + color.code + '</div>';
	}
	return html;

}


SCN.prototype.addWishlistTopButton = function(){

let html = '<div class="wishlist-top-container "> <button title="View wishlist" class="uk-button uk-width-auto uk-width-expand@s  sc-wishlist-toggle" uk-toggle="target: #sc-wishlist-panel"><span uk-icon="icon:heart; ratio: 1;" class="uk-icon"></span> Wishlist</button></div>';

let wltop = jQuery('#sc-top-filter').find('.wishlist-top-container');

if(wltop){
	if(wltop.length<1){
jQuery('#sc-top-filter').append(html);
	}

}

this.wishlist_trigger_btn_added = true;

}

SCN.prototype.addWishlistPageButton = function(){

	let html = '<div class="wishlist-top-container"> <button title="View slab details" class="uk-button uk-width-auto uk-width-expand@s  sc-wishlist-toggle" uk-toggle="target: #sc-wishlist-panel"><span uk-icon="icon:heart; ratio: 1;" class="uk-icon"></span> Wishlist</button></div>';
	
	jQuery('#sc-top-filter').append(html);
	
	
	}


UIkit.util.on(document, 'itemshown', '.uk-lightbox', function (e, item) {

	let slabID = jQuery(e.current).find('.sc-lightbox-specs').data('slabid');
	console.log(slabID);
	jQuery.post(SCC.APIRoot + 'slab_view/' + SCC.company, {
		slabid: slabID
	});

});




SCN.prototype.startListeners = function ($) {


//	console.log('start-listiners')


	$('#paint-brand-selector').val(this.paintBrand);
	$('.palette').click(function () {

		let rgb = $(this).data('color');
		$('#colortool').data('color', rgb);


		//$('#colormatch .uk-modal-body').css('background-color','rgb('+rgb+')');
		//	console.log(textColor(rgb))

		$('#selected-color').css('background-color', 'rgb(' + rgb + ')');
		$('#selected-color').removeClass(' sc-light sc-dark');
		$('#selected-color').addClass(SCC.textColor(rgb));
		$.get('https://slabcloud.com/api/colors/brands?brand=' + SCC.paintBrand + '&color=' + rgb, function (d) {


			$('#colortool').html(SCC.generateMatchedColors(d));














			UIkit.modal('#colormatch').show();

		});

	});


	$('#paint-brand-selector').unbind().on('change', function () {

		SCC.paintBrand = $(this).val();
		let rgb = $('#colortool').data('color');

		$.get('https://slabcloud.com/api/colors/brands?brand=' + SCC.paintBrand + '&color=' + rgb, function (d) {


			$('#colortool').html(SCC.generateMatchedColors(d));



		});





	});




	$('.sc-share').unbind().click(function () {
		const itemType = $(this).data('type');

		if (itemType == 'copy') {
			SCC.copyURL();

		} else {
			const url = window.location.href;
			let params = `scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no,width=320,left=200,height=400`;

			if (itemType == 'facebook') {
				let link = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
				open(link, 'test', params);
			}

			if (itemType == 'pinterest') {
				//alert(itemType);
				let productImage = $('.sz-product-img').data('src');
				//	alert(productImage);

				let link = 'https://pinterest.com/pin/create/button/?url=' + encodeURIComponent(url) + '&media=' + encodeURIComponent(productImage) + '&description=' + encodeURIComponent($('#sc-pp-title').text());
				console.log(link);
				//link ='http://pinterest.com/pin/create/button/?url=https%3A%2F%2Fslabcloud.com%2Fsandbox%2F2021%2Fv22%2F%23marble%2Fbreccia-capraia&media=https%3A%2F%2Fslabcloud.com%2Fscdata%2Ftextures%2F1024%2Fbd007471c088992ffb151de9626c6990.jpg&description=BRECCIA%20CAPRAIA';
				console.log(link);
				open(link, 'test', params);
			}

		}
		//$('#sharer-frame').html('<iframe src="https://www.facebook.com/sharer/sharer.php?u=' + url+'"></iframe>');

		//UIkit.modal('#sharer').show();
		/*

		var productImage = SCI.imgRoot + '1920/' + data.img;
		var facebookURL = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
		var pinterestURL = 'https://pinterest.com/pin/create/button/?url=' + url + '&media=' + productImage + '&description=' + data.name + ' ' + data.material;
		$('#sc-share-pinterest').attr('href', encodeURI(pinterestURL));
		$('#sc-share-facebook').attr('href', encodeURI(facebookURL));
		*/



		//alert(itemType);



	});



	$('#filter-reset').unbind().click(function () {

		SCC.filterReset();

	});

	$('#wishlist-inquiry').unbind().click(function () {


		let wislistIDS = SCC.wishlist.join(',');



		$('#sc-wishlist-form-modal').find("input[name=slabid]").val(wislistIDS);
		$('#sc-wishlist-form-modal').find("input[name=slabnotes_input]").val(SCC.getSlabNotes(SCC.wishlist));
		$('#sc-wishlist-form-modal').find("input[name=url]").val(window.location.href);
		UIkit.modal('#sc-wishlist-form-modal').show();

	});

	this.whishlistButtons();
	$('#sc-wishlist-clear').unbind().click(function () {
		if (confirm('Are you sure? This will clear your wishlist.')) {
			SCC.slabFav('clear', false);
			SCC.updateWishList();
		}
	});





	$('.scpb-visualizer').click(function () {

		const texture = $(this).parent().data('texture');
		//	alert(texture);

		//history.pushState(false, 'Room Visualizer', '#visualize');


		if (!SCC.visualizerDisplayed) {
			let tmp = '';
			if (SCC.company == 'v2') { tmp = '8.php'; }
			$('#viz-wrapper').html('<iframe id="visualizer-iframe" frameborder="0" class="sc-iframe" allowfullscreen="" allow="gyroscope; accelerometer; xr-spatial-tracking; vr;" scrolling="no" src="https://slabcloud.com/visualizer3d/' + tmp + '?company=' + SCC.company + '&counteroptexture=' + texture + '#autoplay"><iframe>');

			SCC.visualizerDisplayed = true;
		} else {

			var visualizerWindow = document.getElementById("visualizer-iframe").contentWindow;
			visualizerWindow.postMessage({
				applyStone: texture
			}, 'https://slabcloud.com');
		}
		setTimeout(function () {
			let newURL = window.location.href + '&visualizer';
			if(!SCC.disableHistory){
			history.pushState(false, false, newURL);
			}
			UIkit.modal('#visualizer-modal').show();
			SCC.visualizerOpen = true;
			$("body").css("overflow", "hidden");

		}, 200);


		//	UIkit.modal('#visualizer-modal').show();

	});




	$('.scpb-slab3d').click(function () {

		const texture = $(this).parent().data('texture');

		if (!SCC.disableHistory) {
			try {
			  history.pushState(false, '3D Visualizer', '#slab3d');
			} catch (e) {
			  console.log('Unable to update browser history');
			  // Perhaps fallback to a different approach or just continue without the navigation
			}
		  }

		$('#slab3d-wrapper').html('<iframe id="slab3d-iframe" frameborder="0" class="sc-iframe" scrolling="yes" allowfullscreen="true" src="https://slabcloud.com/tools/3dslab/?company=' + SCC.company + '&img=' + texture + '"><iframe>');


		//	var visualizerWindow = document.getElementById("slab3d-iframe").contentWindow;
		//	visualizerWindow.postMessage({applyStone:texture}, 'https://slabcloud.com');

		setTimeout(function () {
			let newURL = window.location.href + '/visualizer';
			if(!SCC.disableHistory){
			history.pushState(false, false, newURL);
			}
			UIkit.modal('#slab3d-modal').show();

			$("body").css("overflow", "hidden");

		}, 200);


		//	UIkit.modal('#visualizer-modal').show();

	});



	$('.scpb-3dedges').click(function () {

		const texture = $(this).parent().data('texture');
		const slabName = $('#sc-pp-title').text();
		//console.log(slabName);
		if (!SCC.disableHistory) {
			try {
			  history.pushState(false, 'Edge Visualizer', '#3dedges');
			} catch (e) {
			  console.log('Unable to update browser history');
			  // Perhaps fallback to a different approach or just continue without the navigation
			}
		  }


let edgesLink = 'https://slabcloud.com/tools/edges/?company='+SCC.company+'&slab='+texture+'&name='+slabName;
if(SCC.companyConfig.edge_version==2){
edgesLink = 'https://slabcloud.com/tools/edge/?theme=light&company='+SCC.company+'&slab='+texture+'&name='+slabName;
}
if(SCC.companyConfig.edge_version==3){
	edgesLink = 'https://slabcloud.com/tools/edge/?theme=dark&company='+SCC.company+'&slab='+texture+'&name='+slabName;
	}

		$('#edges-frame').html('<iframe id="slab3d-iframe" frameborder="0" class="sc-iframe" scrolling="yes" allowfullscreen="true" src="'+edgesLink+'"><iframe>');


		//	var visualizerWindow = document.getElementById("slab3d-iframe").contentWindow;
		//	visualizerWindow.postMessage({applyStone:texture}, 'https://slabcloud.com');

		setTimeout(function () {
			let newURL = window.location.href + '/3dedges';
			if(!SCC.disableHistory){
			history.pushState(false, false, newURL);
			}
			UIkit.modal('#edges').show();

			$("body").css("overflow", "hidden");

		}, 200);


		//	UIkit.modal('#visualizer-modal').show();

	});	





	$('.scpb-quote').click(function () {

		let productSlug = $(this).parent().data('slug');
		$('#sc-quote-form-modal').find("input[name=slug]").val(productSlug);
		$('#sc-quote-form-modal').find("input[name=url]").val(window.location.href);

		UIkit.modal('#sc-quote-form-modal').show();
	});


	$('.sc-slab-inquire-btn').unbind().click(function () {
		let slabID = $(this).data('slabid');
		$('#sc-inquiry-form-form').find("input[name=slabid]").val(slabID);
		$('#sc-inquiry-form-form').find("input[name=url]").val(window.location.href);
		UIkit.modal('#sc-inquiry-form-modal').show();
	});

	$('.sc-slab-email-btn').unbind().click(function () {
		let slabID = $(this).data('slabid');
		$('#sc-slab-email-form-form').find("input[name=slabid]").val(slabID);
		$('#sc-slab-email-form-form').find("input[name=url]").val(window.location.href);
		UIkit.modal('#sc-slab-email-form-modal').show();
	});


	$('.sc-bookmatch-btn').unbind().click(function () {
		let slabID = $(this).data('slabid');

		$('#bookmatch-iframe').attr('src', 'https://slabcloud.com/tools/bookmatch/?company=' + SCC.company + '&slab=' + slabID);
		UIkit.modal('#sc-bookmatch').show();

	});



	$('.sc-measure-btn').unbind().click(function () {
		let slabID = $(this).data('slabid');
	//	alert(SCC.companyConfig.measure_version);
		let measureURL = 'https://slabcloud.com/tools/measure7/';
		if(SCC.companyConfig.measure_version ==2){
			measureURL = 'https://slabcloud.com/tools/measurement/'

		}
		$('#measure-iframe').attr('src', measureURL+'?company=' + SCC.company + '&slab=' + slabID);
		
		UIkit.modal('#sc-measure').show();

	});

	


	$('.sc-ar-btn').unbind().click(function () {
		let slabID = $(this).data('slabid');
		let arURL = 'https://slabcloud.com/tools/ar/';






		$('#ar-iframe').attr('src', arURL + '?company=' + SCC.company + '&id=' + slabID);



		setTimeout(function () {
			if (!SCC.disableHistory) {
				history.pushState(false, '3d/AR Viusalizer', window.location.href + '&ar-visualizer');
			}
			UIkit.modal('#ar-modal').show();
			SCC.arOpen = true;
			//$("body").css("overflow", "hidden");

		}, 200);










	});


	//FILTER ACTIONS	
	$('.sc-custom_filter').unbind().change(function () {

		let source = $(this).data('source').toLowerCase();
		let selected = $(this).val();

		if($(this).data('dependents')){
			let dependents = $(this).data('dependents').split(',');
			dependents.forEach(function(destination){

				updateFilterDependents(source,destination,selected);
			});

		}


		$('.sc-' + source + '-select').val(selected);
		SCC.filter['cq_' + source] = selected.toLowerCase();

		

		SCC.getList(false);
	});


	function updateFilterDependents(source, destination, selected) {

		if (!SCC['select_html_' + destination.toLowerCase()]) {
			SCC['select_html_' + destination.toLowerCase()] = $('.sc-' + destination.toLowerCase() + '-select').html();
		}

		SCC.filter['cq_' + destination.toLowerCase()] = '';

		let extraParams =[]
		let ep = '';

	if(SCC.filtersByType){			
		extraParams.push('type='+SCC.filter.cq_type);
		}


	if(extraParams.length >0){
		ep = '?'+extraParams.join('&');	
	}


		if (selected.length > 0) {
			$.get(SCC.APIRoot + 'filterDependent/' + SCC.company + '/' + source + '/' + destination + '/' + selected+ep, function (d) {
				let htmlOptions = '<option value="">Any ' + destination + '</option>';
				if (d) {
					d.forEach(function (item) {
						htmlOptions += '<option value="' + item + '">' + item + '</option>';
					});
				}
				$('.sc-' + destination.toLowerCase() + '-select').html(htmlOptions);
			});
		} else {
			$('.sc-' + destination.toLowerCase() + '-select').html(SCC['select_html_' + destination.toLowerCase()]);
		}


	}



	$('.sc-min-length').unbind().on('keyup blur change', function () {
		let q = $(this).val();
		delay(function () {
			if (SCC.filter.minLength != q) {
				SCC.filter.minLength = q;
				SCC.filter.minWidth = $('.sc-min-width').val();
				SCC.getList(false);
			}
		}, 500);

	});

	$('.sc-min-width').unbind().on('keyup blur change', function () {
		let q = $(this).val();
		delay(function () {
			if (SCC.filter.minWidth != q) {
				SCC.filter.minWidth = q;
				SCC.filter.minLength = $('.sc-min-length').val();
				SCC.getList(false);
			}
		}, 500);

	});

	$('.sc-search').unbind().on('keyup change', function (e) {
		var q = $(this).val();
		SCC.filter.q = q;

		if (q.length > 0) {
			$('.sc-search-icon').attr('uk-icon', 'close');
		} else {
			$('.sc-search-icon').attr('uk-icon', 'search');

		}


if(SCC.company=='cutinstone'){

if ((e.type === 'keyup' && e.keyCode === 13) || e.type === 'change') {
		if (q.length > 2) {
			delay(function () {
				$('.sc-search').val(q);
				SCC.getList(false);
			}, 100);
		}
	}



}else{


		if (q.length > 2) {
		delay(function () {
			$('.sc-search').val(q);
			SCC.getList(false);
		}, 500);
	}


}



	});

	$('.sc-search-icon').unbind().on('click', function () {
		delay(function () {
			//	if ($('.sc-search').val().length > 0) {
			$('.sc-search').val('');
			SCC.filter.q = '';
			SCC.getList(false);
			$(this).attr('uk-icon', 'search');
			//	}

		}, 300);

	});



	// Bind Click functions
	$('.color-select').unbind().click(function () {

		let colorSrc = $(this).parent().data('color-src');



		$('.sc-color-selector').removeClass('cs-active');
		$(this).parent().addClass('cs-active');
		$('.sc-color-selector').not(".cs-active").find('.color-select').removeClass('active');

		if ($(this).hasClass('active')) {
			$(this).removeClass('active');
		} else {
			$(this).addClass('active');
		}

		var selectedColors = [];

		$('.sc-color-selector').find('.active').each(function () {
			var selectedColor = $(this).data('color');
			$('.sc-color-selector').not(".cs-active").find('[data-color="' + selectedColor + '"]').addClass('active');
			selectedColors.push(selectedColor);

		});


		// Set SCI Filter for API request parameters
		if (selectedColors.length > 0) {
			SCC.filter.scolors = selectedColors.join('+');
			if (colorSrc) {
				SCC.filter.color_src = colorSrc;
			}
		} else {
			delete SCC.filter.scolors;
		}

		SCC.getList(false);
	});

	SCC.updateWishList();
	SCC.checkFavorites();
	$('.sc-wishlist-toggle').click(function () {

		UIkit.lightbox('#sc-wishlist');
	});


	$('.sc-detail-close').unbind().click(function () {
		let currentURL = window.location.href;
		if (SCC.pluginMode == 'spa') {
			let pageLink = currentURL.split('#')[0];
			if(!SCC.disableHistory){
			history.pushState(null, null, pageLink);
			}
		} else {

			let pageLink = currentURL.substr(0, currentURL.lastIndexOf("/") + 1);
			console.log(pageLink);
			if(!SCC.disableHistory){
			history.pushState(null, null, pageLink);
			}
		}

	});

	window.onpopstate = this.hashCheck;


}


SCN.prototype.hashCheck = function () {
	//UIkit.modal('#ar-modal').close();
if(!SCC.arOpen && !SCC.visualizerOpen){

		jQuery('.sc-detail-close').trigger('click');
	}else{



	if(SCC.arOpen){
//		jQuery('#ar-iframe').attr('src', '');
jQuery('#ar-modal').find('.uk-close').trigger('click');
	//window.UIkit.modal('#ar-modal').close();
	SCC.arOpen = false;
	}

	if (SCC.visualizerOpen) {
		//	alert('open');
		jQuery('#visualizer-modal').find('.uk-close').trigger('click');
		
		
		//jQuery('#ar-modal').find('.uk-close').trigger('click');
		SCC.visualizerOpen = false;

	} 
	let hashParts = window.location.href.split('#');
}

}



SCN.prototype.createFormItem = function (d) {

	//	console.log(d);




	let width = '1';
	let required = '';
	let conditioned = '';
	if (d.condition_source) {
		conditioned = 'sc-conditioned';
	}
	if (d.required == '1') {
		required = 'required';
	}

	if (d.width && d.type != 'textarea') {
		width = d.width;
	}

	let item = '	<div data-target="' + d.name + '" class="uk-grid-margin uk-width-1-' + width + '@s ' + conditioned + '">';

	if (d.showlabel) {
		if (d.showlabel == '1') {
			item += '<label class="uk-form-label" for="form-stacked-text">' + d.name + '</label>';
		}
	}

	if (d.type == 'text') {
		item += '<input name="' + d.name + '"' + required + ' class="uk-input sc-validate" type="text" placeholder="' + d.name + '">';
	}

	if (d.type == 'attachment') {
		item += '<div class="uk-width-1-1" uk-margin><div uk-form-custom="target: true" class="sc-attachment  uk-form-width-large">	<input class="sc-attachment" name="files[]" type="file" multiple>	<input class="uk-input uk-form-width-medium" type="text" placeholder="' + d.name + '" disabled></div></div>';
	}

	if (d.type == 'textarea') {
		item += ' <textarea name="' + d.name + '" class="uk-textarea" rows="5" placeholder="' + d.name + '">' + d.default + '</textarea>';
	}

	if (d.type == 'textblock') {
		item += '<div class="textblock">'+d.default + '</div>';
	}

	if (d.type == 'divider') {
		let marginTop = '';
		let marginBottom = '';
		if (d.margin_top) {
			marginTop = 'margin-top:' + d.margin_top + 'px; ';
		}
		if (d.margin_bottom) {
			marginBottom = 'margin-bottom:' + d.margin_bottom + 'px; ';
		}
		let style = 'style="' + marginTop + marginBottom + '" ';
		item += '<hr ' + style + '>';
	}


	if (d.type == 'select') {
		item += '<select data-source="' + d.name.toLowerCase() + '" name="' + d.name + '"' + required + ' class="uk-select sc-validate">';


		if (d.default) {
			item += '<option disabled selected value="">' + d.default + '</option>';
		}
		if (d.selectitems.length > 0) {
			d.selectitems.forEach((itm) => {
				item += '<option value="' + itm + '">' + itm + '</option>';
			})
		}
		item += '</select>';
	}


	if (d.type == 'checkbox') {
		item += '<div class="uk-margin uk-grid-small uk-child-width-auto uk-grid">';
		if (d.selectitems.length > 0) {
			d.selectitems.forEach((itm) => {
				//				console.log(itm);
				item += ' <label><input data-source="' + d.name + '" name ="' + d.name + '[]" value="' + itm + '" class="uk-checkbox" type="checkbox" > ' + itm + '</label>'

			})
		}
		item += '</div>';

	}


	item += '</div>';

	return item;
}



SCN.prototype.createForm = function (data, formID) {

//		console.log(data);


	let form_title = 'Send us an Inquiry';
	let button_text = 'SEND';
	let slabNotes = '';
	if (data.settings.form_title) {
		form_title = data.settings.form_title;
	}

	if (data.settings.button_text) {
		button_text = data.settings.button_text;
	}
	let endpoint = '';
	if (formID == 'sc-quote-form') {
		endpoint = 'product_quote';
	}
	if (formID == 'sc-inquiry-form') {
		endpoint = 'slab_inquiry';
	}
	if (formID == 'sc-wishlist-form') {
		endpoint = 'wishlist_inquiry';
		slabNotes = '<input type ="hidden" name="slabnotes_input" id="slabnotes_input" />';
	}

	if (formID == 'sc-product-email-form') {
		endpoint = 'product_email';
	}
	if (formID == 'sc-slab-email-form') {
		endpoint = 'slab_email';
	}

	let form = '<div id="' + formID + '-modal"  uk-modal stack="true"><div class="uk-modal-dialog"><form data-endpoint="' + endpoint + '" class="sc-form" id="' + formID + '-form" method="POST" enctype="multipart/form-data" action="https://test.com" novalidate> <button class="uk-modal-close-default" type="button" uk-close></button><div class="uk-modal-header">';
	form += '<h2 class="uk-modal-title inquiry-title">' + form_title + '</h2></div>	<div class="uk-modal-body"><div id="inquiry" class="uk-grid-small" uk-grid> '+slabNotes+' <input name="company" type="hidden" value="' + this.company + '" /><input  name="slabid" type="hidden" /><input  name="url" type="hidden" /><input  name="slug" type="hidden" />';
	if(!data.isShare){
	form += '<div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">First Name</label><input required name="first_name" class="uk-input sc-validate" type="text" placeholder="First Name"/></div>';
	form += '<div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Last Name</label><input required name="last_name" class="uk-input sc-validate" type="text" placeholder="Last Name"/></div>';
	form += '<div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Phone Number</label><input  name="phone" class="uk-input sc-validate" type="text" placeholder="Phone Number"/></div>';
	form += '<div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Email</label><input required name="email" class="uk-input sc-validate" type="email" placeholder="Email"/></div>';
	}else{
		form += '<div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Your Name</label><input name="name" class="uk-input sc-validate" type="text" placeholder="Your Name"/></div>';
		form += '<div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Your Email</label><input name="sender_email" class="uk-input sc-validate" type="email" placeholder="Your Email"/></div>';
		form += '<div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Recipients Name</label><input name="recipient_name" class="uk-input sc-validate" type="text" placeholder="Recipients Name"/></div>';
		form += '<div class="uk-width-1-2"><label class="uk-form-label" for="form-stacked-text">Recipients Email</label><input name="recipient_email" class="uk-input sc-validate" type="email" placeholder="Recipient Email"/></div>';
	}

	if (data.items) {
		data.items.forEach((item) => {
			form += this.createFormItem(item);
		});
	}
	form += '<input type="hidden" name="token" class="token" /></div></div><div class="uk-modal-footer uk-text-right">';
	form += '<button class="uk-button uk-button-default uk-modal-close" type="button">Cancel</button><button id="' + formID + '_send" class="uk-button sc-normal " type="submit">' + button_text + '</button></div></div></form></div>';
	return form;
}

SCN.prototype.wishlistAdd = function (item) {

	
	const wishlistStorage = 'sc_wishlist_' + this.company;
	let storedData = localStorage.getItem(wishlistStorage);

	if (localStorage.getItem(wishlistStorage) !== null) {
		storedData = JSON.parse(storedData);
	} else {
		storedData = [];
	}
	storedData.push(item);
	localStorage.setItem(wishlistStorage, JSON.stringify(storedData));

	return storedData;

}







function scValidate(el) {

	el.find('.sc-validate').each(function () {
		var input = jQuery(this);

		validateInput(input)
	});

	let errors = el.find('.sc-error').length
	if (errors > 0) {
		return false;
	} else {
		return true;
	}

}

function validateInput(input) {
    if (input.is(":visible") && input.prop('required')) {
        if (input.attr('type') == 'email') {
            if (validateEmail(input.val())) {
                setValidInput(input)
            } else {
                setInvalidInput(input)
            }
        } else if (input.attr('type') == 'checkbox') {
            // For checkboxes, check if it's checked
            if (input.is(':checked')) {
                setValidInput(input)
            } else {
                setInvalidInput(input)
            }
        } else if (input.attr('type') == 'radio') {
            // For radio buttons, check if any radio with the same name is checked
            if ($('input[name="' + input.attr('name') + '"]:checked').length > 0) {
                setValidInput(input)
            } else {
                setInvalidInput(input)
            }
        } else {
            // For other input types (text, textarea, etc.)
            if (validateText(input.val())) {
                setValidInput(input)
            } else {
                setInvalidInput(input)
            }
        }
    } else {
        setValidInput(input)
    }
}


function setValidInput(input) {
	input.removeClass('sc-error')
	input.addClass('uk-form-success')
	input.removeClass('uk-form-danger');
}

function setInvalidInput(input) {
	input.addClass('sc-error')
	input.removeClass('uk-form-success')
	input.addClass('uk-form-danger');
	checkOnCorrections(input)
}

function checkOnCorrections(input) {
	input.unbind().on('keyup change', function () {
		validateInput($(this));

	});
}


function validateText(str) {
	var out = false;
	if(str){
	if (str.length > 0) {
		out = true;
	}
}
	return out;
}

function validateEmail(email) {
	var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
	return re.test(String(email).toLowerCase());
}

function SC_INIT_SPA(options) {

	SCC = new SCN(options);

	SCC.spaInit();

	let pageRoute = SCC.getPageRoute();

	if (pageRoute) {
		SCC.getProduct(pageRoute.name);
	}

}

function SC_INIT_STATIC(options) {

	SCC = new SCN(options);

	SCC.staticInit();


}

function scPrompt(headerText, inputText, isRequired, callback) {
	jQuery('#sc-prompt-input').val('');
	jQuery('.sc-prompt-header').text(headerText);
	jQuery('.sc-prompt-input').text(inputText);
	jQuery('#sc-prompt-input').attr('placeholder', inputText);
	UIkit.modal('#scprompt-window').show();
	jQuery('#scprompt-ok').unbind().click(function () {
		var input = jQuery('#sc-prompt-input').val();
		if (input.length > 0) {
			UIkit.modal('#scprompt-window').hide();
			callback(input);
		} else {
			if (isRequired) {
				alert('Description cannot be empty');
			} else {
				callback('');
				UIkit.modal('#scprompt-window').hide();
			}
		}

	});
}

