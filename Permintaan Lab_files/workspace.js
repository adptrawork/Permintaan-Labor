var maxt;

function showTime(numtime) {

	maxt = setTimeout("showTime(" + numtime + ")", 1000);
	Date.prototype.addHours = function (h) {
		this.setHours(this.getHours() + h);
		return this;
	}
	myDate = new Date().addHours(numtime);

	hours = myDate.getHours();
	minutes = myDate.getMinutes();
	seconds = myDate.getSeconds();

	if (hours < 10) hours = "0" + hours;
	if (minutes < 10) minutes = "0" + minutes;
	if (seconds < 10) seconds = "0" + seconds;

	document.getElementById("maxtime").innerHTML = hours + ":" + minutes + ":" + seconds;
}

String.prototype.capitalize = function () {
	return this.replace(/(?:^|\s)\S/g, function (a) {
		return a.toUpperCase();
	});
};

function setIn(id) {
	var z = $(id).attr("temp");
	if ($(id).val() == z) $(id).val('');
	$(id).removeClass("inputstyle").addClass("focusField");
}

function setOut(id) {
	$(id).removeClass("focusField").addClass("inputstyle");
	var z = $(id).attr("temp");
	if ($(id).val() == "") $(id).val(z).css("color", "#ccc");
	else $(id).css("color", "#000");
}

function notif(data, box) {
	var onbox;
	if (box != null) onbox = box;
	else onbox = '#box-notif';
	$(onbox).removeClass('alert').addClass('notif').html(data).show();
	setTimeout("$('" + onbox + "').fadeOut(1200);", 2000);
}

function notifv3(data, box) {
	var onbox;
	if (box != null) onbox = box;
	else onbox = '#box-notif';
	$(onbox).addClass('alert alert-primary w-100').html(data).show();
	setTimeout("$('" + onbox + "').fadeOut(1200);", 2000);
}

function caution(data, box) {
	var onbox;
	if (box != null) onbox = box;
	else onbox = '#box-notif';
	$(onbox).removeClass('notif').addClass('alert').html(data).show();
	setTimeout("$('" + onbox + "').fadeOut(1200);", 2000);
}

function modalLoading(params) {
	if (params == 'show') {
		$('#load').show();
	} else {
		$('#load').hide();
	}
}

$(document).ajaxStop(function () {
	// $('#load').hide();
	modalLoading('hide');
});

function contentloader(urldesire, contentbox) {
	// $('#load').show();
	modalLoading('show');
	$.ajax({
		url: urldesire,
		cache: false,
		success: function (msg) {
			$(contentbox).html(msg);
			$("input").not(".noupper").keypress(function () {
				toUpper(this);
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

			$('.tanggal').datepicker({
				changeMonth: true,
				changeYear: true,
				dateFormat: 'dd/mm/yy'
			});
			$("input").not(".noupper").blur(function () {
				toUpper(this);
			});
			// $('#load').hide();
		}, error: function (error) {
			$('#load').hide();
			console.log(error);
			caution("ERROR : " + error);
		}
	});
}

function contentloaderv2(urldesire, contentbox) {
	swalloading('Sedang menyiapkan data');
	$.ajax({
		url: urldesire,
		cache: false,
		success: function (msg) {
			$(contentbox).html(msg);
			$("input").not(".noupper").keypress(function () {
				toUpper(this);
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

			$('.tanggal').datepicker({
				changeMonth: true,
				changeYear: true,
				dateFormat: 'dd/mm/yy'
			});
			$("input").not(".noupper").blur(function () {
				toUpper(this);
			});
			// $('#load').hide();
			swal.close();
		}, error: function (error) {
			swal.close();
			console.log(error);
			caution("ERROR : " + error);
		}
	});
}

function contentloaderWithTimeout(urldesire, contentbox) {
	// $('#load').show();
	modalLoading('show');
	$.ajax({
		url: urldesire,
		cache: false,
		success: function (msg) {
			$(contentbox).html(msg);
			$("input").not(".noupper").keypress(function () {
				toUpper(this);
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

			$('.tanggal').datepicker({
				changeMonth: true,
				changeYear: true,
				dateFormat: 'dd/mm/yy'
			});
			$("input").not(".noupper").blur(function () {
				toUpper(this);
			});
			// $('#load').hide();
		},
		timeout: 180000, //3 menit
		error: function (jqXHR, textStatus) {
			$('#load').hide();
			if (textStatus === 'timeout') {
				alert('Load terlalu lama, mohon coba lagi !');
				//do something. Try again perhaps?
			}
		}
	});
}



function progressAddMethodPostFile(formid, onbox) {

	var form_data = new FormData(formid[0]);
	$.ajax({
		type: "POST",
		url: formid.attr('action'),
		data: form_data,
		processData: false, // Don't process the files
		contentType: false,
		cache: false,
		dataType: "json",
		success: function (msg) {
			if (onbox != null) {
				switch (msg) {
					case 1:
						notification('Data berhasil ditambahkan', 'success');
						break;
					case 2:
						notification('Ditemukan data dengan nama atau kode yang sama', 'warning');
						break;
					case 3:
						notification('Perubahan Data berhasil disimpan', 'success');
						break;
					case 4:
						notification('Maaf Anda mengirimkan data kosong', 'warning');
						break;
					case 404:
						notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
						break;
					default:
						notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
						break;
					// case 1: notif('Data berhasil ditambahkan',onbox);break;
					// case 2: caution('Ditemukan data dengan nama atau kode yang sama',onbox);break;
					// case 3: notif('Perubahan Data berhasil disimpan',onbox);break;
					// case 4: notif('Maaf Anda mengirimkan data kosong',onbox);break;
					// case 404: caution('Kesalahan Sistem<br>Hubungi Administrator',onbox);break;
					// default: caution('Kesalahan Sistem<br>Hubungi Administrator',onbox);break;
				}

			} else {
				switch (parseInt(msg)) {
					case 1:
						notification('Data berhasil ditambahkan', 'success');
						break;
					case 2:
						notification('Ditemukan data dengan nama atau kode yang sama', 'warning');
						break;
					case 3:
						notification('Perubahan Data berhasil disimpan', 'success');
						break;
					case 4:
						notification('Maaf Anda mengirimkan data kosong', 'warning');
						break;
					case 404:
						notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
						break;
					default:
						notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
						break;
					// case 1: notif('Data berhasil ditambahkan');break;
					// case 2: caution('Ditemukan data dengan nama atau kode yang sama');break;
					// case 3: notif('Perubahan Data berhasil disimpan');break;
					// case 4: notif('Maaf Anda mengirimkan data kosong');break;
					// case 404: caution('Kesalahan Sistem<br>Hubungi Administrator');break;
					// default: caution('Kesalahan Sistem<br>Hubungi Administrator');break;
				}
			}
		}

	});
}

function progressAddMethodPost(formid, onbox) {
	$.ajax({
		type: "POST",
		url: formid.attr('action'),
		data: formid.serialize(),
		dataType: "json",
		success: function (msg) {
			if (onbox != null) {
				switch (msg) {
					case 1:
						notification('Data berhasil ditambahkan', 'success');
						break;
					case 2:
						notification('Ditemukan data dengan nama atau kode yang sama', 'warning');
						break;
					case 3:
						notification('Perubahan Data berhasil disimpan', 'success');
						break;
					case 4:
						notification('Maaf Anda mengirimkan data kosong', 'warning');
						break;
					case 404:
						notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
						break;
					case 403:
						notification('Username sudah terpakai', 'error');
						break;
					default:
						notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
						break;
					// case 1: notif('Data berhasil ditambahkan',onbox);break;
					// case 2: caution('Ditemukan data dengan nama atau kode yang sama',onbox);break;
					// case 3: notif('Perubahan Data berhasil disimpan',onbox);break;
					// case 4: notif('Maaf Anda mengirimkan data kosong',onbox);break;
					// case 404: caution('Kesalahan Sistem<br>Hubungi Administrator',onbox);break;
					// default: caution('Kesalahan Sistem<br>Hubungi Administrator',onbox);break;
				}

			} else {
				switch (parseInt(msg)) {
					case 1:
						notification('Data berhasil ditambahkan', 'success');
						break;
					case 2:
						notification('Ditemukan data dengan nama atau kode yang sama', 'warning');
						break;
					case 3:
						notification('Perubahan Data berhasil disimpan', 'success');
						break;
					case 4:
						notification('Maaf Anda mengirimkan data kosong', 'warning');
						break;
					case 404:
						notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
						break;
					default:
						notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
						break;
					// case 1: notif('Data berhasil ditambahkan');break;
					// case 2: caution('Ditemukan data dengan nama atau kode yang sama');break;
					// case 3: notif('Perubahan Data berhasil disimpan');break;
					// case 4: notif('Maaf Anda mengirimkan data kosong');break;
					// case 404: caution('Kesalahan Sistem<br>Hubungi Administrator');break;
					// default: caution('Kesalahan Sistem<br>Hubungi Administrator');break;
				}
			}
		}

	});
}

function progressAdd(formid) {

	$.ajax({
		type: "POST",
		url: formid.attr('action'),
		data: formid.serialize(),
		dataType: "json",
		success: function (msg) {

			switch (parseInt(msg)) {
				case 1:
					notif('Data berhasil ditambahkan');
					break;
				case 2:
					notif('Ditemukan data dengan nama atau kode yang sama');
					break;
				case 3:
					notif('Perubahan Data berhasil disimpan');
					break;
				case 404:
					caution('Kesalahan Sistem<br>Hubungi Administrator');
					break;
				default:
					caution('Kesalahan Sistem<br>Hubungi Administrator');
					break;
			}

		}
	});
}

function progressAddCallback(formid, callback) {
	$.ajax({
		type: "POST",
		url: formid.attr('action'),
		data: formid.serialize(),
		dataType: "json",
		success: function (msg) {
			switch (msg) {
				case 1:
					notification('Data berhasil ditambahkan', 'success');
					callback();
					break;
				case 2:
					notification('Ditemukan data dengan nama atau kode yang sama', 'warning');
					break;
				case 3:
					notification('Perubahan Data berhasil disimpan', 'success');
					callback();
					break;
				case 4:
					notification('Maaf Anda mengirimkan data kosong', 'warning');
					break;
				case 404:
					notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
					break;
				default:
					notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
					break;
			}
		}
	});
}

function acceptDelete(deleteid, urlcontent, trID, trClass) {
	var idRow = (trID != null) ? trID : deleteid;
	var urlrd;
	if (urlcontent != null) urlrd = urlcontent;
	$("#load").show()
	$.ajax({
		type: "POST",
		url: $('#formConfirm').attr('action'),
		data: $('#formConfirm').serialize(),
		dataType: "json",
		success: function (msg) {
			$("#load").hide()
			switch (parseInt(msg)) {
				case 1:
					$('tr#' + idRow).slideUp();
					$('tr[class^=' + trClass + ']').slideUp();
					notification('Data berhasil dihapus', 'success');
					$('#confirmbox').hide();
					break;
				case 3:
					setTimeout("contentloader('" + urlrd + "','#content')", 1200);
					notification('Data berhasil dihapus', 'success');
					$('#confirmbox').hide();
					break;
				case 4:
					setTimeout(window.location.reload(), 1200);
					notification('Data berhasil dihapus', 'success');
					$('#confirmbox').hide();
					break;
				case 2:
					notification('Data tidak dapat dihapus karena terkait dengan data yang lain', 'warning');
					$('#confirmbox').hide();
					break;
				case 6:
					notification('Pasien Belum Discherge', 'warning');
					$('#confirmbox').hide();
					break;
				default:
					notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
					break;
				// case 1: $('tr#'+idRow).slideUp();$('tr[class^='+trClass+']').slideUp();notif('Data berhasil dihapus'); $('#confirmbox').hide(); break;
				// case 3: setTimeout("contentloader('"+urlrd+"','#content')",1200); notif('Data berhasil dihapus'); $('#confirmbox').hide(); break;
				// case 2: caution('Data tidak dapat dihapus karena terkait dengan data yang lain'); $('#confirmbox').hide(); break;
				//           default: caution('Kesalahan Sistem<br>Hubungi Administrator');break;
			}
		},
		error: function (data) {
			$("#load").hide()
			console.log(data.responseText);
			if (data.status == 200) {
				notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
			}
		}
	});
}

function acceptAction(deleteid, urlcontent, trID, trClass, key) {
	var idRow = (trID != null) ? trID : deleteid;
	var urlrd;
	if (urlcontent != null) urlrd = urlcontent;
	$("#load").show()
	$.ajax({
		type: "POST",
		url: $('#formConfirm').attr('action'),
		data: $('#formConfirm').serialize(),
		dataType: "json",
		success: function (msg) {
			$("#load").hide()
			switch (parseInt(msg)) {
				case 1:
					$('tr#' + idRow).slideUp();
					$('tr[class^=' + trClass + ']').slideUp();
					notification('Data berhasil dihapus', 'success');
					$('#confirmbox').hide();
					break;
				case 3:
					setTimeout("contentloader('" + urlrd + "','#content')", 1200);
					notification('Data berhasil dihapus', 'success');
					$('#confirmbox').hide();
					break;
				case 4:
					setTimeout(window.location.reload(), 1200);
					notification('Data berhasil dihapus', 'success');
					$('#confirmbox').hide();
					break;
				case 2:
					notification('Data tidak dapat dihapus karena terkait dengan data yang lain', 'warning');
					$('#confirmbox').hide();
					break;
				case 6:
					notification('Pasien Belum Discherge', 'warning');
					$('#confirmbox').hide();
					break;
				case 7:
					notification('Data berhasil diupdate', 'warning');
					$('#confirmbox').hide();
					window.location = "";
					break;
				default:
					notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
					break;
				// case 1: $('tr#'+idRow).slideUp();$('tr[class^='+trClass+']').slideUp();notif('Data berhasil dihapus'); $('#confirmbox').hide(); break;
				// case 3: setTimeout("contentloader('"+urlrd+"','#content')",1200); notif('Data berhasil dihapus'); $('#confirmbox').hide(); break;
				// case 2: caution('Data tidak dapat dihapus karena terkait dengan data yang lain'); $('#confirmbox').hide(); break;
				//           default: caution('Kesalahan Sistem<br>Hubungi Administrator');break;
			}
		},
		error: function (data) {
			$("#load").hide()
			console.log(data.responseText);
			if (data.status == 200) {
				notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
			}
		}
	});
}

function acceptConfirm(callback) {
	$.ajax({
		type: "POST",
		url: $('#formConfirm').attr('action'),
		data: $('#formConfirm').serialize(),
		dataType: "json",
		success: function (data) {
			switch (parseInt(data.status)) {
				case 1:
					notif(data.message);
					$('#confirmbox').hide();
					if (callback !== undefined) {
						callback()
					}
					break;
				case 3:
					notif(data.message);
					$('#confirmbox').hide();
					if (callback !== undefined) {
						callback()
					}
					break;
				case 5:
					notification(data.message);
					$('#confirmbox').hide();
					if (callback !== undefined) {
						callback()
					}
					break;
				case 2:
					caution(data.message);
					$('#confirmbox').hide();
					console.log(data);
					break;
				case 200:
					$('#confirmbox').hide();
					toastr.options.onHidden = callback();
					toastr.success(data.message, 'BERHASIL!', { timeOut: 1500 });
					setTimeout(function () {
						location.reload();
					}, 3300);
					break;
				case 400:
					$('#confirmbox').hide();
					toastr.options.onHidden = callback();
					toastr.error(data.message, 'GAGAL!', { timeOut: 3000 });
					break;
				default:
					caution('Kesalahan Sistem<br>Hubungi Administrator');
					break;
			}

		},
		error: function (data) {
			toastr.error('Kesalahan Respon Server', 'GAGAL!');
			console.log(data);
			$('#confirmbox').hide();
		}
	});
}

function acceptDeleteKunjungan(deleteid, urlcontent, trID, trClass) {
	if ($("#id_alasan").val() == '') {
		popalert("Alasan pembatalan belum dipilih")
		return false
	}
	var idRow = (trID != null) ? trID : deleteid;
	var urlrd;
	if (urlcontent != null) urlrd = urlcontent;
	$("#hapus").attr('disabled', true)
	$("#load").show()
	$.ajax({
		type: "POST",
		url: $('#formConfirm').attr('action'),
		data: $('#formConfirm').serialize(),
		dataType: "json",
		success: function (msg) {
			$("#load").hide()
			switch (parseInt(msg)) {
				case 1:
					$('tr#' + idRow).slideUp();
					$('tr[class^=' + trClass + ']').slideUp();
					notification('Pasien berhasil dibatalkan', 'success');
					$('#confirmbox').hide();
					break;
				case 3:
					setTimeout("contentloader('" + urlrd + "','#content')", 1200);
					notification('Data berhasil dihapus', 'success');
					$('#confirmbox').hide();
					break;
				case 4:
					setTimeout(window.location.reload(), 1200);
					notification('Data berhasil dihapus', 'success');
					$('#confirmbox').hide();
					break;
				case 2:
					$("#hapus").attr('disabled', false)
					notification('Data tidak dapat dihapus karena terkait dengan data yang lain', 'warning');
					$('#confirmbox').hide();
					break;
				case 6:
					$("#hapus").attr('disabled', false)
					notification('Pasien Belum Discherge', 'warning');
					$('#confirmbox').hide();
					break;
				default:
					notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
					break;
				// case 1: $('tr#'+idRow).slideUp();$('tr[class^='+trClass+']').slideUp();notif('Data berhasil dihapus'); $('#confirmbox').hide(); break;
				// case 3: setTimeout("contentloader('"+urlrd+"','#content')",1200); notif('Data berhasil dihapus'); $('#confirmbox').hide(); break;
				// case 2: caution('Data tidak dapat dihapus karena terkait dengan data yang lain'); $('#confirmbox').hide(); break;
				//           default: caution('Kesalahan Sistem<br>Hubungi Administrator');break;
			}
		},
		error: function (data) {
			$("#hapus").attr('disabled', false)
			$("#load").hide()
			console.log(data.responseText);
			if (data.status == 200) {
				notification('Kesalahan Sistem<br>Hubungi Administrator', 'error');
			}
		}
	});
}


//function confirmDialog(textconfirm,urldelete,deleteid,urlcontent,trID,trClass) {
//
//	  $('#admission').html('');
//           var idRow = (trID != null)?trID:deleteid;
//	  var winleft = ($(window).width()/2)-200;
//	  if (urlcontent != null) {
//			$('#confirmbox').addClass('confirmbox').css('left',winleft).html(textconfirm+"<br><form style='margin-top: 10px' action='"+urldelete+"' method='post' id='formConfirm' onsubmit='acceptDelete("+deleteid+",\""+urlcontent+"\"); return false'><input type='hidden' name='id' value='"+deleteid+"'><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#"+idRow+", td."+idRow+"\").css(\"background\",\"#fff\");$(\"tr[class^="+trClass+"]\").css(\"background\",\"#fff\"); '></form>").slideDown();
//	  } else {
//			$('#confirmbox').addClass('confirmbox').css('left',winleft).html(textconfirm+"<br><form style='margin-top: 10px' action='"+urldelete+"' method='post' id='formConfirm' onsubmit='acceptDelete("+deleteid+","+null+",\""+idRow+"\",\""+trClass+"\"); return false'><input type='hidden' name='id' value='"+deleteid+"'><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#"+idRow+"\").css(\"background\",\"#fff\");$(\"tr[class^="+trClass+"]\").css(\"background\",\"#fff\");'></form>").slideDown();
//          }
//
//               $('tr#'+idRow+',td.'+idRow).css("background","#FCE1E3");
//               $('tr[class^='+trClass+']').css("background","#FCE1E3");
//
//}
/**
 *
 * @param {string} textconfirm
 * @param {string} url
 * @param {string} id
 * @param {string} callback untuk memanggil fungsi berikan nama sebagai string
 * @return {undefined}
 */
function showConfirmDialog(textconfirm, url, id, callback, norm = null) {

	$('#admission').html('');
	var winleft = ($(window).width() / 2) - 200;
	if (norm == null) {
	$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + url + "' method='post' id='formConfirm' onsubmit='acceptConfirm(" + callback + "); return false;'><input type='hidden' name='id' value='" + id + "'><input type='submit' value='Ya' name='ok' class='stylebutton'><input type='button' class='stylebutton' style='background-color:#cccac8;' value='Tidak' onclick='$(\"#confirmbox\").slideUp();'></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + url + "' method='post' id='formConfirm' onsubmit='acceptConfirm(" + callback + "); return false;'><input type='hidden' name='id' value='" + id + "'><input type='hidden' name='norm' value='" + norm + "'><input type='submit' value='Ya' name='ok' class='stylebutton'><input type='button' class='stylebutton' style='background-color:#cccac8;' value='Tidak' onclick='$(\"#confirmbox\").slideUp();'></form>").slideDown();
	}

}

function showFormConfirm(textconfirm, urldelete, deleteid, urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;
	if (urlcontent != null) {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + ",\"" + urlcontent + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
	}

	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}


function showFormConfirm1(textconfirm, urldelete, deleteid, key,urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;
	if (urlcontent != null) {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptAction(" + deleteid + ",\"" + urlcontent + "\",\"" + key + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='hidden' name='key' value='" + key + "'><input type='submit' value='Nonaktifkan' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptAction(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\",\"" + key + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='hidden' name='key' value='" + key + "'><input type='submit' value='Nonaktifkan' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
	}

	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}

function showFormConfirm2(textconfirm, urldelete, deleteid, key,urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;
	if (urlcontent != null) {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptAction(" + deleteid + ",\"" + urlcontent + "\",\"" + key + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='hidden' name='key' value='" + key + "'><input type='hidden' name='action' value='aktifkan'><input type='submit' value='Aktifkan' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptAction(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\",\"" + key + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='hidden' name='key' value='" + key + "'><input type='hidden' name='action' value='aktifkan'><input type='submit' value='Aktifkan' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
	}

	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}

function showFormConfirm_reloade(textconfirm, urldelete, deleteid, urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;
	if (urlcontent != null) {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + ",\"" + urlcontent + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Hapus' name='hapus' class='stylebutton' onclick='location.reload()'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
	}

	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}
function showFormConfirm_reloadev2(textconfirm, urldelete, deleteid, urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;
	if (urlcontent != null) {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + ",\"" + urlcontent + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' class='btn btn-success' value='Hapus' name='hapus' class='stylebutton' onclick='location.reload()'><input type='button' class='btn btn-danger' value='Batal' style='background-color:red !important;' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
	}

	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}


function showFormConfirm_reloade2(textconfirm, urldelete, deleteid, urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;
	if (urlcontent != null) {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + ",\"" + urlcontent + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Ya' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Ya' name='hapus' class='stylebutton' onclick='location.reload()'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
	}

	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}

function showFormConfirmBooking(textconfirm, urldelete, deleteid, urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;

	$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\"); return false'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='confirm' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();


	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}

function showFormConfirmInput(textconfirm, urldelete, deleteid, urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;
	if (urlcontent != null) {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + ",\"" + urlcontent + "\"); return false'><input type='text' name='alasan'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\"); return false'><label>Alasan :</label><textarea name='alasan'></textarea><br><input type='hidden' name='id' value='" + deleteid + "'><br><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
	}

	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}


// function showFormBatalKunj(textconfirm, urldelete, deleteid, urlcontent, trID, trClass) {

// 	$.ajax({
// 		type: 'GET',
// 		url: "<?php echo app_base_url('admisi/pelaksanaan_pelayanan/ews/control') ?>",
// 		dataType: 'json',
// 		success: function (data) {
// 			console.log(data);
// 		}
// 	})

// 	$('#admission').html('');
// 	var idRow = (trID != null) ? trID : deleteid;
// 	var winleft = ($(window).width() / 2) - 200;
// 	if (urlcontent != null) {
// 		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + ",\"" + urlcontent + "\"); return false'><input type='text' name='alasan'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
// 	} else {
// 		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\"); return false'><label>Alasan :</label><select name='id_alasan' id='id_alasan'></select><br><input type='hidden' name='id' value='" + deleteid + "'><br><input type='submit' value='Hapus' name='hapus' class='stylebutton'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
// 	}

// 	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
// 	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

// }

function showFormConfirmInput2(textconfirm, urldelete, deleteid, urlcontent, trID, trClass) {

	$('#admission').html('');
	var idRow = (trID != null) ? trID : deleteid;
	var winleft = ($(window).width() / 2) - 200;
	if (urlcontent != null) {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + ",\"" + urlcontent + "\"); return false'><input type='text' name='alasan'><input type='hidden' name='id' value='" + deleteid + "'><input type='submit' value='Hapus' name='hapus' class='stylebutton' onclick='location.reload()'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + ", td." + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\"); '></form>").slideDown();
	} else {
		$('#confirmbox').addClass('confirmbox').css('left', winleft).html(textconfirm + "<br><form style='margin-top: 10px' action='" + urldelete + "' method='post' id='formConfirm' onsubmit='acceptDelete(" + deleteid + "," + null + ",\"" + idRow + "\",\"" + trClass + "\"); return false'><label>Alasan :</label><textarea name='alasan'></textarea><br><input type='hidden' name='id' value='" + deleteid + "'><br><input type='submit' value='Hapus' name='hapus' class='stylebutton' onclick='location.reload()'><input type='button' class='stylebutton' value='Batal' onclick='$(\"#confirmbox\").slideUp(); $(\"tr#" + idRow + "\").css(\"background\",\"#fff\");$(\"tr[class^=" + trClass + "]\").css(\"background\",\"#fff\");'></form>").slideDown();
	}

	$('tr#' + idRow + ',td.' + idRow).css("background", "#FCE1E3");
	$('tr[class^=' + trClass + ']').css("background", "#FCE1E3");

}

function changeRole(val) {
	if (val.value != "") {
		$("#load").show();
		$.ajax({
			type: "POST",
			data: "id=" + val.value,
			url: val.attributes.label.nodeValue,
			dataType: "json",
			async: false,
			success: function (data) {
				console.log(data.msg);
				if (data.status == 1) {
					notification(data.msg, 'success');
					window.location.reload();
				} else if (data.status == 2) {
					notification(data.msg, 'success');
					window.location.reload();
				} else {
					notification(data.msg, 'error');
					window.location.reload();
				}

			}
		});
	} else {
		notification('Maaf tidak ada role yang di pilih', 'warning');
	}
}

function count_age(date) {
	var tanggal = date.value;
	var now = new Date();
	var day = now.getUTCDate();
	var month = now.getUTCMonth() + 1;
	var year = now.getYear() + 1900;
	var elem = tanggal.split('/');
	var tahun = elem[2];
	var bulan = elem[1];
	var hari = elem[0];

	if ((tahun == 0 && bulan == 0 && tahun == 0) || tanggal == null || tanggal == '' || (tanggal == day + '/' + month + '/' + year)) {
		$('#umur-tahun').html(0);
		$('#umur-bulan').html(0);
		$('#umur-hari').html(0);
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

	$('#umur-tahun').html(tahun);
	$('#umur-bulan').html(bulan);
	$('#umur-hari').html(hari);
}

function setMainMargin() {
	const ribbonheight = ($(".ribbon").height()) + 20;
	$(".main").css('margin-top', ribbonheight + 'px');
}

function swalloading(text) {
	window.swal({
		title: "Mohon Tunggu",
		text: text,
		buttons: false,
		closeOnClickOutside: false,
		closeOnEsc: false
	});
}

function updateAntrol(url, kode_booking, taskid) {
	$.ajax({
		url: url + "/v2/antrol/search?sub=update_v2",
		type: "POST",
		dataType: "json",
		data: {
			id: kode_booking,
			taskid: taskid,
		},
		success: function (response) {
			// console.log(response);
			if (response != null && response.selected) {
				if (response.selected.metadata.code == 200) {
					toastr.success('Berhasil Update Antrian')
				} else {
					toastr.error('Status Update Antrian', response.selected.metadata.message)
				}
			} else {
				toastr.error('Antrian tidak ditemukan');
			}
		},
		error: function (res) {
			toastr.error('Gagal Update Antrian');
			console.log(res.responseText);
		}
	});
}


$(function () {
	$(document).ready(function () {
		setMainMargin()
		$(window).resize(function () {
			setMainMargin()
		});
	});

	$("#timepanel a,#userpanel a").click(function () {
		if ($(this).next(".subpanel").is(':visible')) {
			$(this).next(".subpanel").hide();
			$("#mainpanel li a").removeClass('active');
		} else {
			$(".subpanel").hide();
			$(this).next(".subpanel").toggle();
			$("#mainpanel li a").removeClass('active');
			$(this).toggleClass('active');
		}
		return false;
	});

	$(document).click(function () {
		$(".subpanel").hide();
		$("#mainpanel li a").removeClass('active');
	});

	$('.subpanel').click(function (e) {
		e.stopPropagation();
	});

	$(".mainmodule li").click(function () {
		if ($('.leafribbon').is(":visible")) {
			$('#hidegrid').click();
			return;
		}

		var no_split = $(this).attr("class");
		var no = no_split.split("-");

		$(".assetnav").hide();
		$('.leafribbon,#box-' + no[1]).show();
		$(".mainmodule li").css({
			background: 'none',
			color: '#ffffff',
		});
		$(this).css({
			background: '#f4f6fa',
			color: '#000000',
		});
		// var leafheight = ($(".leafribbon").height()) + 70;
		// $(".main").css('margin-top', leafheight + 'px')
		$('#showgrid').click();

	});


	$("ul.asseticon li").click(function () {
		var url = $(this).find("div").attr("url");
		$('.leafribbon').hide();
		setCookies('menu', 'tutup', '10');
		//var leafheight = ($(".leafribbon").height());
		var leafheight = 70;
		$(".main").css('margin-top', leafheight + 'px');
		window.location = url;
	});

	$('#hidegrid').click(function () {
		setCookies('menu', 'tutup', '10');
		$('.leafribbon,#hidegrid').hide();
		$('#showgrid').show();
		// $('.main').css('margin-top', '70px');
		setMainMargin()
		// $('.mainmodule li').css('background', 'none');
		// $('.mainmodule li').css('color', '#ffffff');
	});

	$('#showgrid').click(function () {
		setCookies('menu', 'buka', '10');
		$('.leafribbon,#hidegrid').show();
		$('#showgrid').hide();
		// var leafheight = ($(".leafribbon").height()) + 70;
		// $(".main").css('margin-top', leafheight + 'px');
		// $('.mainmodule li').css('background', 'none');
		// $('.mainmodule li').css('color', '#ffffff');
	});


	// Fungsi untuk Tips //

	$('.help_button').click(function () {
		setCookies('tips', 'tutup', '10');
		$('#bulbon').show();
		$('#bulboff').hide();
		$('#help').fadeOut();
	});

	$('#bulbon').click(function () {
		setCookies('tips', 'buka', '10');
		$(this).hide();
		$('#bulboff').show();
		$('#help').fadeIn();
	});
});

function noRm($value) {
	let no = '';
	const jml = $value.length;
		switch (jml) {
			case 1:
				no = "00000" + $value;
				break;
			case 2:
				no = "0000" + $value;
				break;
			case 3:
				no = "000" + $value;
				break;
			case 4:
				no = "00" + $value;
				break;
			case 5:
				no = "0" + $value;
				break;
			case 6:
				no = $value;
				break;
			default:
				no = $value;
				break;
		}
		if (jml == 0)
			no = "000001";
	return no;
}
