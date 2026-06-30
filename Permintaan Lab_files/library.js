var counter = 0;

var message = "Sorry, right-click has been disabled";

function translate_tanggal(tanggal) {
	var elem = tanggal.split('-');
	var tahun = elem[2];
	var array_bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
	var bulan = elem[1];

	var nama_bulan = array_bulan[parseInt(bulan) - 1];
	var hari = elem[0];

	return hari + " " + nama_bulan + " " + tahun;
}

function clickIE() {
	if (document.all) {
		(message);
		return false;
	}
}

function ac_nama_packing_barang_non_stok(data, kustomisasi) {
	//urutan parameter array generik,nama_barang,kekuatan,sediaan,satuan,pabrik
	// console.log(data);
	var str = '';
	str += '<div class=result>';
	str += '<b>' + data[1] + '</b>';
	var kekuatan = (data[2] != null && data[2] != 0) ? ' ' + data[2] : '';
	var sep_kekuatan = (data[2] != null && data[2] != 0) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ',' : '';
	var sediaan = '';
	if ((data[3] != null && data[3] != '') && (data[0] == 'Generik' || data[0] == 'Non Generik')) {
		sediaan = (data[0] != '' && data[0] != null) ? ' ' + data[3] : '';
	}
	var factory = (data[5] != null && data[5] != 'None') ? data[5] : '';
	var pabrik = '';
	var kustom = '';
	// if(kustomisasi==null){
	//     pabrik=(data[0]=='Generik')?'<br>\n\<b>Pabrik :</b><i>'+factory+'</i>':'';
	// }else{
	//     pabrik=(data[0]=='Generik')?' '+factory:'';
	//     kustom='<br>\n\<b>'+kustomisasi[0]+' :</b><i>'+kustomisasi[1]+'</i>';
	// }
	str += '<i>' + kekuatan + sep_kekuatan + sediaan + ' @' + data[4] + '</i>' + pabrik + kustom + '</br>';
	str += '<i> <b>sisa </b> : ' + data[5] + '</i>';
	str += '</div>';

	return str;
}

function clickNS(e) {
	if (document.layers || (document.getElementById && !document.all)) {
		if (e.which == 2 || e.which == 3) {
			(message);
			return false;
		}
	}
}

//Format Nilai Uang
function number_format(a, b, c, d) {
	a = Math.round(a * Math.pow(10, b)) / Math.pow(10, b);
	e = a + '';
	f = e.split('.');
	if (!f[0]) {
		f[0] = '0';
	}
	if (!f[1]) {
		f[1] = '';
	}
	if (f[1].length < b) {
		g = f[1];
		for (i = f[1].length + 1; i <= b; i++) {
			g += '0';
		}
		f[1] = g;
	}
	if (d != '' && f[0].length > 3) {
		h = f[0];
		f[0] = '';
		for (j = 3; j < h.length; j += 3) {
			i = h.slice(h.length - j, h.length - j + 3);
			f[0] = d + i + f[0] + '';
		}
		j = h.substr(0, (h.length % 3 == 0) ? 3 : (h.length % 3));
		f[0] = j + f[0];
	}
	c = (b <= 0) ? '' : c;
	return f[0] + c + f[1];
}

//Menghitung Umur dari tanggal ditentukan

function hitungUmur() {
	var tanggal = $('#tglLahir').attr('value');
	var now = new Date();
	var day = now.getUTCDate();
	var month = now.getUTCMonth() + 1;
	var year = now.getYear() + 1900;
	var elem = tanggal.split('/');
	var tahun = elem[2];
	var bulan = elem[1];
	var hari = elem[0];
	if ((tahun == 0 && bulan == 0 && tahun == 0) || tanggal == null || tanggal == '' || (tanggal == day + '/' + month + '/' + year)) {
		$('#umur-tahun').attr('value', 0);
		$('#umur-bulan').attr('value', 0);
		$('#umur-hari').attr('value', 0);
		return false;
	}

	tahun = year - tahun;
	bulan = month - bulan;
	hari = day - hari;

	var jumlahHari;
	var bulanTemp = (month == 1) ? 12 : month - 1;
	if (bulanTemp == 1 || bulanTemp == 3 || bulanTemp == 5 || bulanTemp == 7 || bulanTemp == 8 || bulanTemp == 10 || bulanTemp == 12) {
		jumlahHari = 31;
	} else if (bulanTemp == 2) {
		if (tahun % 4 == 0)
			jumlahHari = 29;
		else
			jumlahHari = 28;
	} else {
		jumlahHari = 30;
	}

	if (hari < 0) {
		hari += jumlahHari;
		bulan--;
	}
	if (bulan < 0 || (bulan == 0 && tahun != 0)) {
		bulan += 12;
		tahun--;
	}
	if (bulan == 12) {
		bulan = 0;
		tahun += 1;
	}

	$('#umur-tahun').attr('value', tahun);
	$('#umur-bulan').attr('value', bulan);
	$('#umur-hari').attr('value', hari);
	// ojo di ganti bos
	$('#umur').html(tahun + ' Tahun ' + bulan + ' Bulan ' + hari + ' Hari');
}


function hitungMasaKerja(selectorInput, selectorTahun, selectorBulan, selectorHari) {
	console.log('crap');
	var tanggal = $(selectorInput).attr('value');
	var now = new Date();
	var day = now.getUTCDate();
	var month = now.getUTCMonth() + 1;
	var year = now.getYear() + 1900;
	var elem = tanggal.split('/');
	var tahun = elem[2];
	var bulan = elem[1];
	var hari = elem[0];
	if ((tahun == 0 && bulan == 0 && tahun == 0) || tanggal == null || tanggal == '' || (tanggal == day + '/' + month + '/' + year)) {
		$(selectorTahun).attr('value', 0);
		$(selectorBulan).attr('value', 0);
		$(selectorHari).attr('value', 0);
		return false;
	}

	tahun = year - tahun;
	bulan = month - bulan;
	hari = day - hari;

	var jumlahHari;
	var bulanTemp = (month == 1) ? 12 : month - 1;
	if (bulanTemp == 1 || bulanTemp == 3 || bulanTemp == 5 || bulanTemp == 7 || bulanTemp == 8 || bulanTemp == 10 || bulanTemp == 12) {
		jumlahHari = 31;
	} else if (bulanTemp == 2) {
		if (tahun % 4 == 0)
			jumlahHari = 29;
		else
			jumlahHari = 28;
	} else {
		jumlahHari = 30;
	}

	if (hari < 0) {
		hari += jumlahHari;
		bulan--;
	}
	if (bulan < 0 || (bulan == 0 && tahun != 0)) {
		bulan += 12;
		tahun--;
	}
	if (bulan == 12) {
		bulan = 0;
		tahun += 1;
	}
	$(selectorTahun).attr('value', tahun);
	$(selectorBulan).attr('value', bulan);
	$(selectorHari).attr('value', hari);
	// $('#umur').html(tahun+' Tahun ' +bulan+ ' Bulan ' +hari+ ' Hari');
}

function datetime4date(datetime) {
	////mengubah datetime dr oracle menjadi date format indonesia
	if (datetime == '' || datetime == null) {
		return '00/00/0000';
	} else {
		var date = datetime.split(' ');
		var tgl = date[0].split('-');
		var tgl_new = tgl[2] + '/' + tgl[1] + '/' + tgl[0];
		return tgl_new;
	}
}

function datetime7date(datetime) {
	////mengubah datetime dr oracle menjadi date format indonesia
	if (datetime == '' || datetime == null) {
		return 'null';
	} else {
		var date = datetime.split(' ');
		var tgl = date[0].split('-');
		var tgl_new = tgl[2] + '/' + tgl[1] + '/' + tgl[0];
		return tgl_new;
	}
}

function date4mysql(date) {
	//mengubah date dr oracle menjadi date format indonesia
	if (date == '' || date == null) {
		return '00/00/0000';
	} else {
		var tgl = date.split('-');
		var tgl_new = tgl[2] + '/' + tgl[1] + '/' + tgl[0];
		return tgl_new;
	}
}

function Angka(obj) {
	a = obj.value;
	b = a.replace(/[^\d]/g, '');
	c = '';
	lengthchar = b.length;
	j = 0;
	for (i = lengthchar; i > 0; i--) {
		j = j + 1;
		if (((j % 3) == 1) && (j != 1)) {
			c = b.substr(i - 1, 1) + '' + c;
		} else {
			c = b.substr(i - 1, 1) + c;
		}
	}
	obj.value = c;
}

function FormNum(obj) {
	a = obj.value;
	b = a.replace(/[^\d]/g, '');
	c = '';
	lengthchar = b.length;
	j = 0;
	for (i = lengthchar; i > 0; i--) {
		j = j + 1;
		if (((j % 3) == 1) && (j != 1)) {
			c = b.substr(i - 1, 1) + '.' + c;
		} else {
			c = b.substr(i - 1, 1) + c;
		}
	}
	obj.value = c;
}

function Desimal(obj) {
	a = obj.value;
	var reg = new RegExp(/[0-9]+(?:\.[0-9]{0,2})?/g)
	b = a.match(reg, '');
	if (b == null) {
		obj.value = '';
	} else {
		obj.value = b[0];
	}

}


function HanyaAngka(evt) {
	var ASCIICode = (evt.which) ? evt.which : evt.keyCode;
	
	// Izinkan angka 0-9 (kode 48-57), angka numpad 0-9 (kode 96-105), dan tombol kontrol seperti backspace (8), tab (9), delete (46), arrow (37-40)
	if (
		(ASCIICode >= 48 && ASCIICode <= 57) || 
		(ASCIICode >= 96 && ASCIICode <= 105) || 
		ASCIICode === 8 || ASCIICode === 9 || ASCIICode === 46 || 
		(ASCIICode >= 37 && ASCIICode <= 40)
	) {
		return true;
	}

	swal({
		title: "Hanya Boleh Angka",
		icon: "error"
	});
	return false;
}


function SkalaNyeri(evt, obj) {
	// Only ASCII character in that range allowed

	var ASCIICode = (evt.which) ? evt.which : evt.keyCode
	// console.log(obj.value);
	if (ASCIICode > 31 && (ASCIICode < 43 || ASCIICode > 57)) {
		swal({
			title: "Hanya Boleh Angka",
			icon: "error"
		})
		evt.value = ''
		return false;
	}
	if (obj.value > 10) {
		swal({
			title: "Skala nyeri hanya 0-10",
			icon: "error"
		})
		obj.value = ''
		return false;
	}
	return true;
}

function DesimalKoma(obj) {
	a = obj.value;
	var reg = new RegExp(/[0-9]+(?:\,[0-9]{0,2})?/g)
	b = a.match(reg, '');
	if (b == null) {
		obj.value = '';
	} else {
		obj.value = b[0];
	}

}


function ThousandSeparator(number) {
	var a = number.replace(/[^\d\,]/g, '');
	var temp = a.toString().split(',');

	var ret = "";

	if (temp[0].length > 3) {
		for (var i = temp[0].length - 1, j = 0; i >= 0; i--, j++) {
			ret = ret + temp[0].substr(j, 1);
			if (i % 3 == 0 && i > 0) {
				ret = ret + '.';
			}
		}
	} else {
		ret = temp[0];
	}

	if (temp.length > 1) {
		ret = ret + ',' + temp[1];
	}

	return ret;
}

function CurrencyKeyUpTest(obj) {
	var a = obj.value;
	var reg_check = new RegExp(/^[0-9]{1,3}(?:\.[0-9]{3})*(?:\,[0-9]{0,2})?$/g);
	var b = a.match(reg_check, '');
	if (b == null) {
		var c = ThousandSeparator(a);
		if (c.match(reg_check, '') == null) {
			var reg = new RegExp(/^[0-9]{1,3}(?:\.[0-9]{3})*(?:\,[0-9]{0,2})?/g);
			var d = c.match(reg);
			if (d == null) {
				obj.value = '';
			} else {
				obj.value = d[0];
			}
		} else {
			obj.value = c;
		}
	} else {
		obj.value = b[0];
	}
}

function PersenCheck(obj) {
	a = obj.value;
	// var reg = new RegExp(/^[1]{0,1}[0-9]{0,2}(?:\.[0-9]{0,2})?/g);
	var reg = new RegExp(/^[1-9][0-9]?$|^100$/g);
	b = a.match(reg, '');
	if (b == null) {
		obj.value = '';
	} else {
		obj.value = b[0];
	}
}

function rupiah(number) {
	const parts = number.toString().split('.');
	parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
	return parts.join(',');
}


function AlpaNumerik(obj) {
	a = obj.value;
	if (a != null && a != '') {
		var reg = new RegExp(/^[a-zA-Z0-9 ]+$/g);
		var b = a.substr(a.length - 1, 1);
		var c = b.match(reg, '');
		if (c != null) {
			obj.value = a;
		} else {
			obj.value = a.substr(0, a.length - 1);
		}

	} else {
		obj.value = '';
	}

}

function titikKeKoma(obj) {
	var a = obj.toString();
	var b = '';
	if (a != null) {
		b = a.replace(/\./g, ',');
	}
	return b;
}

function komaKeTitik(obj) {
    if (obj == null) return '0'; // tangani undefined/null

    var a = obj.toString();
    var b = a.replace(/\,/g, '.');
    return b;
}

function numberToCurrency(a) {
	if (a != '' && a != null) {
		a = a.toString();
		var b = a.replace(/[^\d\,]/g, '');
		var dump = b.split(',');
		var c = '';
		var lengthchar = dump[0].length;
		var j = 0;
		for (var i = lengthchar; i > 0; i--) {
			j = j + 1;
			if (((j % 3) == 1) && (j != 1)) {
				c = dump[0].substr(i - 1, 1) + '.' + c;
			} else {
				c = dump[0].substr(i - 1, 1) + c;
			}
		}

		if (dump.length > 1) {
			if (dump[1].length > 0) {
				c += ',' + dump[1];
			} else {
				c += ',';
			}
		}
		return c;
	} else {
		return '';
	}
}

function floatToCurrency(a) {
	if (a != '' && a != null) {

		if (typeof a != 'number' || !isNaN(a) || Number.isInteger(a)) {
			a = parseFloat(a);
		}

		a = a.toFixed(2).toString();
		var b = a.replace(/[^\d\.]/g, '');
		var temp = a.split('.');
		if (temp.length > 1) {
			return numberToCurrency2(temp[0]) + ',' + temp[1];
		} else {
			return numberToCurrency2(b);
		}

	} else {
		return '';
	}
}

function numberToCurrency2(a) {
	if (a != null && !isNaN(a)) {
		//var b=Math.ceil(parseFloat(a));
		var b = parseInt(a);
		var angka = b.toString();
		var c = '';
		var lengthchar = angka.length;
		var j = 0;
		for (var i = lengthchar; i > 0; i--) {
			j = j + 1;
			if (((j % 3) == 1) && (j != 1)) {
				c = angka.substr(i - 1, 1) + '.' + c;
			} else {
				c = angka.substr(i - 1, 1) + c;
			}
		}
		return c;
	} else {
		return '';
	}
}

function currencyToNumber(a) {
	if (a != null || a != '') {
		var b = a.toString();
		var pecah_koma = b.split(',');
		pecah_koma[0] = pecah_koma[0].replace(/\.+/g, '');
		c = pecah_koma.join('.');
		return parseFloat(c);
	} else {
		return '';
	}
}

function formatNumber(obj) {
	var a = obj.value;
	obj.value = numberToCurrency(a);
}

function currencyToNumber3(a) {
	if (a != null || a != '') {
		var b = a.toString();
		var pecah_koma = b.split(',');
		pecah_koma[0] = pecah_koma[0].replace(/\.+/g, '');
		c = pecah_koma.join('.');

		if (pecah_koma.length > 1) {
			if (pecah_koma[1].length > 0) {
				c += ',' + pecah_koma[1];
			} else {
				c += '';
			}
		}
		return parseFloat(c);
	} else {
		return '';
	}
}


function addDynamicElement() {
	var holder = document.getElementById('dynamic-elements'),
		el = document.createElement('div'),
		trigName = 'dynval' + counter,
		destName = 'dynid[' + counter + ']',
		destID = 'dynid' + counter,
		byrName = 'byr[' + counter + ']',
		elInner = '';

	elInner += '<input type="text" name="' + trigName + '" id="' + trigName + '" class=formKcl>';
	elInner += '<input type="hidden" name="' + destName + '" id="' + destID + '">';
	elInner += '<select name="' + trigName + '" class=mini-select><option value="1">Reimbursment</option><option value="2">Kredit</option></select>';
	elInner += '<input type="button" value="Hapus" style="white-space: nowrap;" onclick="removeMe(this)">';

	el.innerHTML = elInner;
	holder.appendChild(el);

	$('#dynval' + counter).autocomplete("<?= app_base_url('/admisi/search?opsi=asuransi') ?>",
		{
			parse: function (data) {
				var parsed = [];
				for (var i = 0; i < data.length; i++) {
					parsed[i] = {
						data: data[i],
						value: data[i].jenis_asuransi // nama field yang dicari
					};
				}
				return parsed;
			},
			formatItem: function (data, i, max) {
				var str = '<div class=result><b style="text-transform:capitalize">' + data.jenis_asuransi + '</b></div>';
				return str;
			},
			width: 270, // panjang tampilan pencarian autocomplete yang akan muncul di bawah textbox pencarian
			dataType: 'json' // tipe data yang diterima oleh library ini disetup sebagai JSON
		}).result(
			function (event, data, formated) {
				$('#' + trigName).attr('value', data.jenis_asuransi);
				$('#' + destID).attr('value', data.id_jenis_asuransi);
			}
		);

	counter++;
}

function removeMe(el) {
	var parent = el.parentNode;
	parent.parentNode.removeChild(parent);
}

function removeMe_double(el) {
	var parent = el.parentNode.parentNode;
	parent.parentNode.removeChild(parent);
}

var counter = 0;

function addDynamicElement2() {
	var holder = document.getElementById('dynamic-elements2'),
		el = document.createElement('div'),
		trigName = 'dynaval' + counter,
		destName = 'dynaid[' + counter + ']',
		destiID = 'dynaid' + counter,
		elInner = '';

	elInner += '<input type="text" name="' + trigName + '" id="' + trigName + '">';
	elInner += '<input type="hidden" name="' + destName + '" id="' + destiID + '" value="">';
	elInner += '<input type="button" value="Hapus" onclick="removeMe(this)">';

	el.innerHTML = elInner;
	holder.appendChild(el);

	$('#' + trigName).autocomplete("<?= app_base_url('/admisi/search?opsi=charity') ?>",
		{
			parse: function (data) {
				var parsed = [];
				for (var i = 0; i < data.length; i++) {
					parsed[i] = {
						data: data[i],
						value: data[i].jenis_acharity // nama field yang dicari
					};
				}
				return parsed;
			},
			formatItem: function (data, i, max) {
				var str = '<div class=result><b style="text-transform:capitalize">' + data.jenis_charity + '</b> <i>Kode: ' + data.id_jenis_charity + '</i></div>';
				return str;
			},
			width: 270, // panjang tampilan pencarian autocomplete yang akan muncul di bawah textbox pencarian
			dataType: 'json' // tipe data yang diterima oleh library ini disetup sebagai JSON
		}).result(
			function (event, data, formated) {
				$('#' + trigName).attr('value', data.jenis_charity);
				$('#' + destiID).attr('value', data.id_jenis_charity);
			}
		);

	counter++;

}

function removeMe2(el) {
	var parent = el.parentNode;
	parent.parentNode.removeChild(parent);
}


function removeHtmlTag(strx) {
	if (strx.indexOf("<") != -1) {
		var s = strx.split("<");
		for (var i = 0; i < s.length; i++) {
			if (s[i].indexOf(">") != -1) {
				s[i] = s[i].substring(s[i].indexOf(">") + 1, s[i].length);
			}
		}
		strx = s.join(" ");
	}
	return strx;
}

/*
if (document.layers) {
		   document.captureEvents(Event.MOUSEDOWN);document.onmousedown=clickNS;
} else {
		   document.onmouseup=clickNS;document.oncontextmenu=clickIE;
}

document.oncontextmenu=new Function("return false")
*/
$(document).ready(function () {
	//Aksi DOM umur

	$('.main').delegate('#umur-hari, #umur-bulan, #umur-tahun', 'blur', function () {
		if ($('#umur-hari').attr('value') == 0) $('#umur-hari').attr('value', '0');
		if ($('#umur-bulan').attr('value') == 0) $('#umur-bulan').attr('value', '0');
		if ($('#umur-tahun').attr('value') == 0) $('#umur-tahun').attr('value', '0');
		var now = new Date();
		var hari = now.getUTCDate() - $('#umur-hari').attr('value');
		var bulan = now.getUTCMonth() + 1 - $('#umur-bulan').attr('value');
		var tahun = now.getYear() - $('#umur-tahun').attr('value') + 1900;
		if (hari == null) hari = 0;
		if (bulan == null) bulan = 0;
		if (tahun == null) tahun = 0;
		var jumlahHari;
		var bulanTemp = (bulan == 1) ? 12 : bulan - 1;
		if (bulanTemp == 1 || bulanTemp == 3 || bulanTemp == 5 || bulanTemp == 7 || bulanTemp == 8 || bulanTemp == 10 || bulanTemp == 12) {
			jumlahHari = 31;
		} else if (bulanTemp == 2) {
			if (tahun % 4 == 0)
				jumlahHari = 29;
			else
				jumlahHari = 28;
		} else {
			jumlahHari = 30;
		}
		if (hari <= 0) {
			bulan--;
			hari += jumlahHari;
		}
		if (bulan <= 0) {
			tahun = tahun--;
			bulan += 12;
		}

		$('#tglLahir').attr('value', hari + '/' + bulan + '/' + tahun);
	});
	$('#tglLahir').datepicker({
		changeMonth: true,
		changeYear: true,
		yearRange: 'c-50:c+10',
		dateFormat: 'dd/mm/yy',
		onSelect: function (dateText, inst) {
			hitungUmur();
		}
	});
	$('#awal').datepicker({
		changeMonth: true,
		changeYear: true,
		dateFormat: 'dd/mm/yy'
	});

	$('#akhir').datepicker({
		changeMonth: true,
		changeYear: true,
		dateFormat: 'dd/mm/yy'
	});

	$('#tanggal').datepicker({
		changeMonth: true,
		changeYear: true,
		dateFormat: 'dd/mm/yy'
	});
});

function parseDate(str) {
	var m = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
	return (m) ? new Date(m[3], m[2] - 1, m[1]) : null;
}

function isNama(str) {
	var reg = /^[a-zA-Z ]+$/g;
	return reg.test(str);
}

function getCookies(c_name) {
	var i, x, y, ARRcookies = document.cookie.split(";");
	for (i = 0; i < ARRcookies.length; i++) {
		x = ARRcookies[i].substr(0, ARRcookies[i].indexOf("="));
		y = ARRcookies[i].substr(ARRcookies[i].indexOf("=") + 1);
		x = x.replace(/^\s+|\s+$/g, "");
		if (x == c_name) {
			return unescape(y);
		}
	}
}

function setCookies(c_name, value, exminutes) {
	var exdate = new Date();
	exdate.setMinutes(exdate.getMinutes() + exminutes, 0, 0);
	var c_value = escape(value) + ((exminutes == null) ? "" : "; expires=" + exdate.toUTCString());
	//alert(c_value+'-->'+exdate.getMinutes()+''+exminutes);
	document.cookie = c_name + "=" + c_value;
}

//fungsi ini untuk standarisasi nama packing barang di autocomplete packing barang, digunakan pada saat menampilkan pilihan autocomplete
function ac_nama_packing_barang(data, kustomisasi) {
	//urutan parameter array generik,nama_barang,kekuatan,sediaan,satuan,pabrik
	var str = '';
	str += '<div class=result>';
	str += '<b>' + data[1] + '</b>';
	var kekuatan = (data[2] != null && data[2] != 0) ? ' ' + data[2] : '';
	var sep_kekuatan = (data[2] != null && data[2] != 0) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ',' : '';
	var sediaan = '';
	if ((data[3] != null && data[3] != '') && (data[0] == 'Generik' || data[0] == 'Non Generik')) {
		sediaan = (data[0] != '' && data[0] != null) ? ' ' + data[3] : '';
	}
	var factory = (data[5] != null && data[5] != 'None') ? data[5] : '';
	var pabrik = '';
	var kustom = '';
	if (kustomisasi == null) {
		pabrik = (data[0] == 'Generik') ? '<br>\n\<b>Pabrik :</b><i>' + factory + '</i>' : '';
	} else {
		pabrik = (data[0] == 'Generik') ? ' ' + factory : '';
		kustom = '<br>\n\<b>' + kustomisasi[0] + ' :</b><i>' + kustomisasi[1] + '</i>';
	}
	str += '<i>' + kekuatan + sep_kekuatan + sediaan + ' @' + data[4] + '</i>' + pabrik + kustom + '</br>';
	// str += '<i> sisa : ' + data[5] + '</i>';
	str += '</div>';

	return str;
}

function ac_nama_packing_barang_wel(data, kustomisasi) {
	//urutan parameter array generik,nama_barang,kekuatan,sediaan,satuan,pabrik
	var str = '';
	str += '<div class=result>';
	str += '<b>' + data[1] + '</b>';
	var kekuatan = (data[2] != null && data[2] != 0) ? ' ' + data[2] : '';
	var sep_kekuatan = (data[2] != null && data[2] != 0) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ',' : '';
	var sediaan = '';
	if ((data[3] != null && data[3] != '') && (data[0] == 'Generik' || data[0] == 'Non Generik')) {
		sediaan = (data[0] != '' && data[0] != null) ? ' ' + data[3] : '';
	}
	var factory = (data[5] != null && data[5] != 'None') ? data[5] : '';
	var pabrik = '';
	var kustom = '';
	if (kustomisasi == null) {
		pabrik = (data[0] == 'Generik') ? '<br>\n\<b>Suplier :</b><i>' + factory + '</i>' : '';
	} else {
		pabrik = (data[0] == 'Generik') ? ' ' + factory : '';
		kustom = '<br>\n\<b>' + kustomisasi[0] + ' :</b><i>' + kustomisasi[1] + '</i>';
	}
	str += '<i>' + kekuatan + sep_kekuatan + sediaan + ' @' + data[4] + '</i>' + pabrik + kustom + '</br>';
	str += '<i> sisa : ' + data[5] + '</i>';
	str += '</div>';

	return str;
}

function ac_nama_packing_barang_wel_v2(data, kustomisasi) {
	//urutan parameter array generik,nama_barang,kekuatan,sediaan,satuan,pabrik
	var str = '';
	str += '<div class=result>';
	str += '<b>' + data[1] + '</b>';
	var kekuatan = (data[2] != null && data[2] != 0) ? ' ' + data[2] : '';
	var sep_kekuatan = (data[2] != null && data[2] != 0) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ',' : '';
	var sediaan = '';
	if ((data[3] != null && data[3] != '') && (data[0] == 'Generik' || data[0] == 'Non Generik')) {
		sediaan = (data[0] != '' && data[0] != null) ? ' ' + data[3] : '';
	}
	var factory = (data[5] != null && data[5] != 'None') ? data[5] : '';
	var pabrik = '';
	var kustom = '';
	if (kustomisasi == null) {
		pabrik = (data[0] == 'Generik') ? '<br>\n\<b>Suplier :</b><i>' + factory + '</i>' : '';
	} else {
		pabrik = (data[0] == 'Generik') ? ' ' + factory : '';
		kustom = '<br>\n\<b>' + kustomisasi[0] + ' :</b><i>' + kustomisasi[1] + '</i>';
	}
	str += '<i>' + kekuatan + sep_kekuatan + sediaan + ' @' + data[4] + '</i>' + pabrik + kustom + '</br>';
	str += '<i> sisa : ' + data[6] + '</i>';
	str += '</div>';

	return str;
}

//fungsi ini untuk standarisasi nama packing barang di autocomplete packing barang, digunakan pada saat menampilkan pilihan autocomplete
function ac_nama_packing_barang_non(data, kustomisasi, hna = null) {
	//urutan parameter array generik,nama_barang,kekuatan,sediaan,satuan,pabrik
	// console.log(data);
	var str = '';
	str += '<div class=result>';
	str += '<b>' + data[1] + '</b>';
	var kekuatan = (data[2] != null && data[2] != 0) ? ' ' + data[2] : '';
	var sep_kekuatan = (data[2] != null && data[2] != 0) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ',' : '';
	var sediaan = '';
	if ((data[3] != null && data[3] != '') && (data[0] == 'Generik' || data[0] == 'Non Generik')) {
		sediaan = (data[0] != '' && data[0] != null) ? ' ' + data[3] : '';
	}
	var factory = (data[5] != null && data[5] != 'None') ? data[5] : '';
	var pabrik = '';
	var kustom = '';

	const batchObat = (data[6] ? `</br><b>Batch :</b> ${data[6]}` : '');
	// if(kustomisasi==null){
	//     pabrik=(data[0]=='Generik')?'<br>\n\<b>Pabrik :</b><i>'+factory+'</i>':'';
	// }else{
	//     pabrik=(data[0]=='Generik')?' '+factory:'';
	//     kustom='<br>\n\<b>'+kustomisasi[0]+' :</b><i>'+kustomisasi[1]+'</i>';
	// }
	str += '<i>' + kekuatan + sep_kekuatan + sediaan + ' @' + data[4] + '</i>' + pabrik + kustom + '</br>';
	str += '<i> <b>sisa </b> : ' + data[5] + '</i>';
	if(hna != null){
		str += '<b>, HNA </b> : ' + rupiah(hna) + '</i>';
	}
	str += batchObat;
	str += '</div>';

	return str;
}

function ac_nama_packing_barang_pemesanan(data, kustomisasi) {
	//urutan parameter array generik,nama_barang,kekuatan,sediaan,satuan,pabrik
	var str = '';
	str += '<div class=result>';
	str += '<b>' + data[1] + '</b>';
	var kekuatan = (data[2] != null && data[2] != 0) ? ' ' + data[2] : '';
	var sep_kekuatan = (data[2] != null && data[2] != 0) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ',' : '';
	var sediaan = '';
	if ((data[3] != null && data[3] != '') && (data[0] == 'Generik' || data[0] == 'Non Generik')) {
		sediaan = (data[0] != '' && data[0] != null) ? ' ' + data[3] : '';
	}
	var factory = (data[5] != null && data[5] != 'None') ? data[5] : '';
	var pabrik = '';
	var kustom = '';
	// if(kustomisasi==null){
	//     pabrik=(data[0]=='Generik')?'<br>\n\<b>Pabrik :</b><i>'+factory+'</i>':'';
	// }else{
	//     pabrik=(data[0]=='Generik')?' '+factory:'';
	//     kustom='<br>\n\<b>'+kustomisasi[0]+' :</b><i>'+kustomisasi[1]+'</i>';
	// }
	str += '<i>' + kekuatan + sep_kekuatan + sediaan + ' </br>harga :Rp.' + data[4] + '</i>' + pabrik + kustom + '</br>';
	str += '<i> tgl : ' + data[5] + '</i>';
	str += '</div>';

	return str;
}

function ac_nama_packing_barang_new(data, kustomisasi) {
	//urutan parameter array generik,nama_barang,kekuatan,sediaan,satuan,pabrik
	var str = '';
	str += '<div class=result>';
	str += '<b>' + data[1] + '</b>';
	var kekuatan = (data[2] != null && data[2] != 0) ? ' ' + data[2] : '';
	var sep_kekuatan = (data[2] != null && data[2] != 0) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ',' : '';
	var sediaan = '';
	if ((data[3] != null && data[3] != '') && (data[0] == 'Generik' || data[0] == 'Non Generik')) {
		sediaan = (data[0] != '' && data[0] != null) ? ' ' + data[3] : '';
	}
	var factory = (data[5] != null && data[5] != 'None') ? data[5] : '';
	var pabrik = '';
	var kustom = '';
	if (kustomisasi == null) {
		pabrik = (data[0] == 'Generik') ? '<br>\n\<b>Pabrik :</b><i>' + factory + '</i>' : '';
	} else {
		pabrik = (data[0] == 'Generik') ? ' ' + factory : '';
		kustom = '<br>\n\<b>' + kustomisasi[0] + ' :</b><i>' + kustomisasi[1] + '</i>';
	}
	str += '<i>' + kekuatan + sep_kekuatan + sediaan + ' @' + data[4] + '</i>' + pabrik + kustom + '</br>';
	str += '<i> sisa : ' + data[5] + '</i>';
	str += '</div>';

	return str;
}

//fungsi ini untuk standarisasi nama packing barang di autocomplete packing barang, digunakan pada saat autocomplete dipilih dan terisi di textbox
function nama_packing_barang(data) {
	//urutan parameter array generik,nama_barang,kekuatan,sediaan,satuan,pabrik
	var kekuatan = (data[2] != null && data[2] != 0) ? ' ' + data[2] : '';
	var sep_kekuatan = (data[2] != null && data[2] != 0) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ',' : '';
	var sediaan = '';
	if (data[3] != null && data[3] != '') {
		sediaan = (data[0] != '' && data[0] != null) && (data[0] == 'Generik' || data[0] == 'Non Generik') ? ' ' + data[3] : '';
	}
	var pabrik = (data[5] != null && data[5] != 'None') ? data[5] : '';
	var str = data[1] + kekuatan + sep_kekuatan + sediaan + ' @' + data[4];

	return str;
}

//mencari jumlah waktu (seperti fungsi time di php)
function cari_times(tanggal_waktu) {
	if (tanggal_waktu == '' || tanggal_waktu == null) {
		return 1;
	} else {
		var a = tanggal_waktu.match(/\d+/g);
		var t = new Date(a[2], a[1] - 1, a[0], a[3], a[4], a[5], 00);
		return t.getTime();
	}
}

function datetime(time) {
	if (time != '' && time != null) {
		var elem = time.split(' ');
		var tgl = elem[0].split('-');
		var tanggal = tgl[2] + '/' + tgl[1] + '/' + tgl[0];

		return tanggal + ' ' + elem[1];
	} else {
		return null;
	}
}
function dateonly(time) {
	if (time != '' && time != null) {
		var elem = time.split(' ');
		var tgl = elem[0].split('-');
		var tanggal = tgl[2] + '/' + tgl[1] + '/' + tgl[0];

		return tanggal;
	} else {
		return null;
	}
}

function removetime(time) {
	if (time != '' && time != null) {
		var elem = time.split(' ');

		return elem[0];
	} else {
		return null;
	}
}

function noRm(value) {
	if (value != null && value != '') {
		// console.log
		var jml = value.toString().length;
		var no = "";
		if (jml == 1)
			no = "00000" + value.toString();
		if (jml == 2)
			no = "0000" + value.toString();
		if (jml == 3)
			no = "000" + value.toString();
		if (jml == 4)
			no = "00" + value.toString();
		if (jml == 5)
			no = "0" + value.toString();
		if (jml == 6)
			no = value.toString();
		if (jml > 6)
			no = value.toString();

		return no.toString();

	} else {
		return '';
	}
}

function noRm8(value) {
	if (value != null && value != '') {
		// console.log
		var jml = value.toString().length;
		var no = "";
		if (jml == 1)
			no = "0000000" + value.toString();
		if (jml == 2)
			no = "000000" + value.toString();
		if (jml == 3)
			no = "00000" + value.toString();
		if (jml == 4)
			no = "0000" + value.toString();
		if (jml == 5)
			no = "000" + value.toString();
		if (jml == 6)
			no = "00" + value.toString();
		if (jml == 7)
			no = "0" + value.toString();
		if (jml == 8)
			no = value.toString();
		if (jml > 8)
			no = value.toString();

		return no.toString();

	} else {
		return '';
	}
}

var __gol = new Array(
	'I/a', 'I/b', 'I/c', 'I/d',
	'II/a', 'II/b', 'II/c', 'II/d',
	'III/a', 'III/b', 'III/c', 'III/d',
	'IV/a', 'IV/b', 'IV/c', 'IV/d', 'IV/e'
);

var __pgk = new Array(
	'Juru Muda', 'Juru Muda Tingkat 1',
	'Juru', 'Juru Tingkat 1',
	'Pengatur Muda', 'Pengatur Muda Tingkat 1',
	'Pengatur', 'Pengatur Tingkat 1',
	'Penata Muda', 'Penata Muda Tingkat 1',
	'Penata', 'Penata Tingkat 1',
	'Pembina', 'Pembina Tingkat 1',
	'Pembina Utama Muda', 'Pembina Utama Madya', 'Pembina Utama'
);

function golongan() {
	return __gol;
}

function pangkat() {
	return __pgk;
}

function get_pangkat(gol) {
	if (gol != null) {
		var key = __gol.indexOf(gol);
		return __pgk[key];
	} else {
		return '';
	}
}

function get_nilai(nilai) {
	if (nilai != null) {
		if (nilai <= 60) {
			return 'Kurang';
		} else if (nilai <= 70) {
			return 'Cukup';
		} else if (nilai <= 90) {
			return 'Baik';
		} else {
			return 'Amat Baik';
		}
	} else {
		return null;
	}
}

function hitungselisihJam(s) {
	//format tanggal 2014-11-4 10:43:00
	var a = s.match(/\d+/g);

	var tglSekarang = new Date();
	//bulan Januari is 0 so bulan kurangi 1
	var tglYangDicari = new Date(a[0], a[1] - 1, a[2], a[3], a[4], a[5], 00);

	var x = tglSekarang - tglYangDicari;
	var y = 60 * 60000; // x adalah untuk mencari jam, 60000 <-- milisecond, nek salah aku diapusi galih S.Kom Senior Programmer

	return x / y;

}


function hitungselisihHari(awal, akhir, tipe = 1) {
	var a = awal.match(/\d+/g)
	var b = akhir.match(/\d+/g)

	// bulan Januari is 0 so bulan kurangi 1
	if (tipe == 1) { // tipe 1. tahun di depan => format tanggal 2023-11-4 10:43:00 atau 2023/11/4 10:43:00 
		var tglAwal = new Date(a[0], a[1] - 1, a[2], a[3], a[4], a[5], 0)
		var tglAkhir = new Date(b[0], b[1] - 1, b[2], b[3], b[4], b[5], 0)
	} else { // tipe 2. tahun di belakang => format tanggal 4-11-2023 10:43:00 atau 4/11/2023 10:43:00
		var tglAwal = new Date(a[2], a[1] - 1, a[0], a[3], a[4], a[5], 0)
		var tglAkhir = new Date(b[2], b[1] - 1, b[0], b[3], b[4], b[5], 0)
	}

	if (tglAwal > tglAkhir) {
		return 'danger' // retrun for negative value
	}

	var x = tglAkhir - tglAwal // selisih
	var y = 60 * 60000 // convert to minutes
	var z = 24 // 24 hour per day

	return (x / y) / z
}

function perhitunganSelisihHari(id_mulai_tanggal, id_selesai_tanggal, id_target, jenis = 1, plusawal = 0, terbilang = false, lastext = '') { // id_awal, id_akhir, target
	var mulai_tanggal = $("#" + id_mulai_tanggal).val()
	var selesai_tanggal = $("#" + id_selesai_tanggal).val()
	var selisih = 0

	if (mulai_tanggal != '' && selesai_tanggal != '') {
		selisih = hitungselisihHari(mulai_tanggal + ' 00:00:00', selesai_tanggal + ' 00:00:00', jenis)
		if (selisih == 'danger') {
			toastr.warning('Tanggal akhir tidak bolek lebih kecil dari tanggal awal')
			$("#" + id_selesai_tanggal).val(mulai_tanggal)
			return false
		}
	}

	plusawal > 0 ? selisih += plusawal : selisih
	
	var set_lastext = lastext != '' ? ' ' + lastext : '';
	var set_terbilang = terbilang == true ? ' (' + terbilang_transform(selisih) + ')' + set_lastext : '';
	var selesai_tanggal = $("#" + id_target).val(selisih + set_terbilang)

}

function terbilang_transform(nilai) {
	// deklarasi variabel nilai sebagai angka matemarika
	// Objek Math bertujuan agar kita bisa melakukan tugas matemarika dengan javascript
	nilai = Math.floor(Math.abs(nilai));
	
	// deklarasi nama angka dalam bahasa indonesia
	var huruf = [
	  '',
	  'Satu',
	  'Dua',
	  'Tiga',
	  'Empat',
	  'Lima',
	  'Enam',
	  'Tujuh',
	  'Delapan',
	  'Sembilan',
	  'Sepuluh',
	  'Sebelas',
	];
	
	 // menyimpan nilai default untuk pembagian
	 var bagi = 0;
	// deklarasi variabel penyimpanan untuk menyimpan proses rumus terbilang
	 var penyimpanan = '';
	
	// rumus terbilang
	if (nilai < 12) {
	  penyimpanan = ' ' + huruf[nilai];
	} else if (nilai < 20) {
	  penyimpanan = terbilang_transform(Math.floor(nilai - 10)) + ' Belas';
	} else if (nilai < 100) {
	  bagi = Math.floor(nilai / 10);
	  penyimpanan = terbilang_transform(bagi) + ' Puluh' + terbilang_transform(nilai % 10);
	} else if (nilai < 200) {
	  penyimpanan = ' Seratus' + terbilang_transform(nilai - 100);
	} else if (nilai < 1000) {
	  bagi = Math.floor(nilai / 100);
	  penyimpanan = terbilang_transform(bagi) + ' Ratus' + terbilang_transform(nilai % 100);
	} else if (nilai < 2000) {
	  penyimpanan = ' Seribu' + terbilang_transform(nilai - 1000);
	} else if (nilai < 1000000) {
	  bagi = Math.floor(nilai / 1000);
	  penyimpanan = terbilang_transform(bagi) + ' Ribu' + terbilang_transform(nilai % 1000);
	} else if (nilai < 1000000000) {
	  bagi = Math.floor(nilai / 1000000);
	  penyimpanan = terbilang_transform(bagi) + ' Juta' + terbilang_transform(nilai % 1000000);
	} else if (nilai < 1000000000000) {
	  bagi = Math.floor(nilai / 1000000000);
	  penyimpanan = terbilang_transform(bagi) + ' Miliar' + terbilang_transform(nilai % 1000000000);
	} else if (nilai < 1000000000000000) {
	  bagi = Math.floor(nilai / 1000000000000);
	  penyimpanan = terbilang_transform(nilai / 1000000000000) + ' Triliun' + terbilang_transform(nilai % 1000000000000);
	}
   
	// mengambalikan nilai yang ada dalam variabel penyimpanan
	return penyimpanan;
  }

function ucfirst(str) {
	// http://kevin.vanzonneveld.net
	// +   original by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +   bugfixed by: Onno Marsman
	// +   improved by: Brett Zamir (http://brett-zamir.me)
	// *     example 1: ucfirst('kevin van zonneveld');
	// *     returns 1: 'Kevin van zonneveld'
	str += '';
	var f = str.charAt(0).toUpperCase();
	return f + str.substr(1);
}

function reloadPage() {
	location.reload();
}

function hitungUmur2(tanggal) {
	//var tanggal = $('#tglLahir').attr('value');
	var elem = tanggal.split('-');
	var tahun = elem[0];
	var bulan = elem[1];
	var hari = elem[2];
	var now = new Date();
	var day = now.getUTCDate();
	var month = now.getUTCMonth() + 1;
	var year = now.getYear() + 1900;

	tahun = year - tahun;
	bulan = month - bulan;
	hari = day - hari;

	var jumlahHari;
	var bulanTemp = (month == 1) ? 12 : month - 1;
	if (bulanTemp == 1 || bulanTemp == 3 || bulanTemp == 5 || bulanTemp == 7 || bulanTemp == 8 || bulanTemp == 10 || bulanTemp == 12) {
		jumlahHari = 31;
	} else if (bulanTemp == 2) {
		if (tahun % 4 == 0)
			jumlahHari = 29;
		else
			jumlahHari = 28;
	} else {
		jumlahHari = 30;
	}

	if (hari < 0) {
		hari += jumlahHari;
		bulan--;
	}

	if (bulan < 0 || (bulan == 0 && tahun != 0)) {
		bulan += 12;
		tahun--;
	}
	if (bulan == 12) {
		bulan = 0;
		tahun += 1;
	}
	return tahun + ' th ' + bulan + ' bln ' + hari + ' hari';
}

function hitungUmurOnly(tanggal) {
	const [day, month, year] = tanggal.split('/').map(Number);
    const now = new Date();
    const currentYear = now.getUTCFullYear();
    const currentMonth = now.getUTCMonth() + 1;
    const currentDay = now.getUTCDate();

    let ageYear = currentYear - year;
    let ageMonth = currentMonth - month;
    let ageDay = currentDay - day;

    if (ageDay < 0) {
        ageDay += new Date(currentYear, currentMonth - 1, 0).getDate();
        ageMonth--;
    }

    if (ageMonth < 0) {
        ageMonth += 12;
        ageYear--;
    }

    return ageYear;

}

function toUpper(obj) {
	var mystring = obj.value;
	var sp = mystring.split(' ');
	var wl = 0;
	var f, r;
	var word = new Array();
	for (i = 0; i < sp.length; i++) {
		f = sp[i].substring(0, 1).toUpperCase();
		r = sp[i].substring(1).toLowerCase();
		word[i] = f + r;
	}
	newstring = word.join(' ');
	obj.value = newstring;
	return obj.value;
}

function popalert(a) {
	$('body').keydown(function (event) {
		if (event.keyCode !== 13 && event.which !== 13) {
			event.preventDefault();
		} else if (event.keyCode == 13 && event.which == 13) {
			event.preventDefault();
			$('#popup_ok').click();
		}
	});
	//$('body').append('<div id="bg" style="width:100%;height:100%;display:block;z-index:999;position:absolute;background-color:#000000;opacity:0.8;top:0;left:0"></div>');
	jAlert(a, 'Perhatian', function (answer) {
		if (answer) {
			$('body').unbind('keydown');
			// $('#bg').remove();
		}
	});

}

function pembulatan_angka(nilai) {
	if (!isNaN(nilai)) {
		return Math.round(nilai * 100) / 100;
	} else {
		return 0;
	}
}

function pembulatan_uang(uang, per) {
	var multiplier = Math.pow(10, per);
	var hasil = Math.ceil(uang / multiplier) * multiplier;
	return hasil;
}

function load_sistem_lama(title, mainframeurl, targeturl) {
	testUrl = targeturl;
	testTitle = title;
	SubpopUpWin = window.open(mainframeurl, '_blank', 'width=800px,height=600px,scrollbars=1,menubar=0,toolbar=no,location=no');
}

function dlog(things) {
	console.log(things);
	return false;
}

function notification(message, type = 'info', title = 'Informasi') {
	// if (type == "success") {
	// 	toastr.success(message, '<i>Success</i>');
	// } else if (type == "error") {
	// 	toastr.error(message, 'error');
	// } else if (type == "warning") {
	// 	toastr.warning(message, 'Warning');
	// } else {
	// 	toastr.info(message, 'Information');
	// }

	swal(title, message, type);
};

function formIdValidation(id, message = '') {
	if($("#" + id).val() == ''){
		text = message != '' ? message : id.replace("_", " ").toUpperCase();
		toastr.warning(text + ' tidak boleh kosong', 'Data belum lengkap!');
		$("#" + id).focus();
		return true;
	}

	return false;
};

// swal konfirmasi sebelum simpan
function swalKonfirmasi(text, callback) {
	if (typeof text === 'function') {
		callback = text || callback;
		var teks = "Apakah anda yakin ?";
	} else {
		var teks = text;
	}
	swal({
		icon: 'info',
		title: 'Konfirmasi',
		text: teks,
		buttons: {
			confirm: {
				text: "Ya",
				value: true,
				visible: true,
				className: "btn btn-info",
				closeModal: true
			},
			cancel: {
				text: "Tidak",
				value: false,
				visible: true,
				className: "btn btn-danger",
				closeModal: true,
			},
		}
	}).then((value) => {
		if (value) {
			callback();
		}
	});
}
function no_rujukan_bpjs(value, panjang) {
	let text = value;
	text = text.padStart(panjang, "0");
	return text;
}

function convertToIDR(value, decimal = false) {
	const tmp = (!decimal ? 0 : decimal);
	return new Intl.NumberFormat('id-ID', { 
					style: 'currency', 
					currency: 'IDR', 
					minimumFractionDigits: tmp, 
					maximumFractionDigits: tmp 
	}).format(value);
}

/**
 * @param {*} target 
 * @param {*} exec 
 */
function showAndHide(target, exec = 0)
{
	if(exec == 0){
		$("#" + target).hide();
	} else {
		$("#" + target).show();
	}
}