import {offerAt,countdownParts,validateOffer} from './offer.js?v=academy-pass-20261205';

const $=id=>document.getElementById(id),dialog=$('bookingDialog'),form=$('bookingForm');
const money=amount=>amount.toLocaleString('en-US');
const dateLabel=value=>new Intl.DateTimeFormat('th-TH',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Bangkok',hour12:false}).format(new Date(value))+' น. กรุงเทพฯ';
const limit=10*1024*1024,allowed=new Set(['image/jpeg','image/png','image/webp','application/pdf']);
let config=null,lastPrice=null,slipUrl=null,opener=null;
function error(message){$('formError').textContent=message;$('formError').hidden=!message;}
function clearSlip(){if(slipUrl)URL.revokeObjectURL(slipUrl);slipUrl=null;$('slipPreview').hidden=true;$('slipPreview').removeAttribute('src');}
function invalidate(){if(!$('messengerHandoff').hidden){$('messengerHandoff').hidden=true;$('bookingMessage').value='';$('copyStatus').textContent='';}}
function syncOffer(){
 if(!config)return null;
 const current=offerAt(config),parts=countdownParts(current.remainingMs);
 if(lastPrice!==current.price){
  const priceLabel=money(current.price)+' บาท';
  const qrFile='promptpay-'+current.price+'.jpg';
  const cutoff=dateLabel(current.endsAt);
  document.querySelectorAll('[data-offer-price]').forEach(el=>el.textContent=money(current.price)+(el.hasAttribute('data-currency')?' บาท':''));
  document.querySelectorAll('[data-payment-amount]').forEach(el=>el.textContent=money(current.price)+'.00 บาท');
  document.querySelectorAll('[data-offer-tag]').forEach(el=>el.textContent='ACADEMY PASS · '+(current.active?'ราคาโปร':'ราคาปกติ'));
  document.querySelectorAll('[data-book]').forEach(button=>{button.disabled=false;button.querySelector('[data-book-label]').textContent=button.hasAttribute('data-book-compact')?'สมัครเรียน':'สมัครเรียน '+priceLabel;});
  $('bookingTitle').textContent='สมัครเรียน NPAi Academy · '+priceLabel;
  const qr=new Image();
  qr.id='paymentQr';
  qr.className='qr';
  qr.alt='QR PromptPay สำหรับชำระ '+priceLabel;
  qr.src='assets/'+qrFile;
  $('paymentQr').replaceWith(qr);
  $('downloadQr').href='assets/'+qrFile;
  $('downloadQr').download='NPAi-Academy-PromptPay-'+current.price+'.jpg';
  $('paymentBankNote').textContent='ตรวจชื่อผู้รับและยอด '+priceLabel+' ในแอปธนาคารก่อนยืนยัน แล้วเก็บสลิปไว้ส่งให้ผู้สอน';
  $('bookingPriceChange').hidden=current.active;
  document.querySelectorAll('[data-countdown]').forEach(el=>{
   el.classList.toggle('expired',!current.active);
   el.querySelector('[data-countdown-title]').textContent=current.active?'ราคาโปรสิ้นสุดใน':'สิ้นสุดราคาโปรแล้ว';
   el.querySelector('[data-offer-end]').textContent=current.active?'ถึง '+cutoff+' · หลังจากนั้น '+money(config.regularPrice)+' บาท':'ราคาปกติ '+priceLabel;
  });
  if(lastPrice!==null&&dialog.open){
   invalidate();
   clearSlip();
   $('paymentSlip').value='';
   $('slipState').textContent='เลือกภาพหรือ PDF ไม่เกิน 10 MB';
  }
  lastPrice=current.price;
 }
 document.querySelectorAll('[data-countdown]').forEach(el=>{el.querySelector('[data-hours]').textContent=parts.hours;el.querySelector('[data-minutes]').textContent=parts.minutes;el.querySelector('[data-seconds]').textContent=parts.seconds;el.querySelector('[role=timer]').setAttribute('aria-label','ราคาโปรสิ้นสุดใน '+parts.hours+' ชั่วโมง '+parts.minutes+' นาที '+parts.seconds+' วินาที');});
 document.querySelectorAll('[data-mobile-offer]').forEach(el=>el.textContent=current.active?'ราคาโปร · '+parts.hours+':'+parts.minutes+':'+parts.seconds:'ราคาปกติ · สมัครครั้งเดียว');
 return current;
}

document.querySelectorAll('[data-book]').forEach(button=>button.addEventListener('click',()=>{if(!syncOffer())return;opener=button;dialog.showModal();document.body.classList.add('modal-open');dialog.scrollTop=0;}));
$('closeBooking').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');form.reset();clearSlip();invalidate();error('');$('slipState').textContent='เลือกภาพหรือ PDF ไม่เกิน 10 MB';if(opener)opener.focus();});
form.addEventListener('input',invalidate);
$('paymentSlip').addEventListener('change',()=>{invalidate();clearSlip();error('');const file=$('paymentSlip').files[0];if(!file){$('slipState').textContent='เลือกภาพหรือ PDF ไม่เกิน 10 MB';return;}if(!allowed.has(file.type)||file.size>limit){$('paymentSlip').value='';$('slipState').textContent='เลือกภาพหรือ PDF ไม่เกิน 10 MB';error('กรุณาเลือกไฟล์ JPG, PNG, WebP หรือ PDF ขนาดไม่เกิน 10 MB');return;}$('slipState').textContent=`เลือกแล้ว: ${file.name} (${(file.size/1024).toFixed(0)} KB) · ยังไม่ได้ส่ง`;if(file.type.startsWith('image/')){slipUrl=URL.createObjectURL(file);$('slipPreview').src=slipUrl;$('slipPreview').hidden=false;}});
async function copy(){syncOffer();const value=$('bookingMessage').value;if(!value)return false;let success=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value);success=true;}}catch{}if(!success){$('bookingMessage').focus();$('bookingMessage').select();try{success=document.execCommand('copy');}catch{}}$('copyStatus').textContent=success?'คัดลอกแล้ว · เปิด Messenger วางข้อความ และแนบสลิป':'คัดลอกอัตโนมัติไม่ได้ · เลือกข้อความด้านบนแล้วคัดลอกเอง';return success;}
form.addEventListener('submit',async event=>{
 event.preventDefault();error('');const offer=syncOffer();if(!offer){error('ยังตรวจราคาปัจจุบันไม่ได้ กรุณารีเฟรชหน้าเว็บ');return;}if(!form.reportValidity())return;
 const name=$('studentName').value.trim(),email=$('studentEmail').value.trim(),phone=$('studentPhone').value.trim(),file=$('paymentSlip').files[0];
 if(!name){error('กรุณากรอกชื่อ–นามสกุล');$('studentName').focus();return;}
 const digits=phone.replace(/[^0-9]/g,'');if(digits.length<9||digits.length>15||!/^[+0-9 ()-]+$/.test(phone)){error('กรุณาตรวจเบอร์โทรให้ถูกต้อง');$('studentPhone').focus();return;}
 if(!file||!allowed.has(file.type)||file.size>limit){error('กรุณาเลือกสลิป JPG, PNG, WebP หรือ PDF ไม่เกิน 10 MB');return;}
 $('bookingMessage').value=`สมัคร NPAi Academy — ${offer.active?'ราคาโปร':'ราคาปกติ'} ${money(offer.price)} บาท\nสมัครครั้งเดียว เข้าถึงทุกคอร์สใน Academy เมื่อเปิดสอน\n\nชื่อ–นามสกุล: ${name}\nอีเมล: ${email}\nเบอร์โทร: ${phone}\nยอดชำระที่แจ้ง: ${money(offer.price)} บาท ผ่าน PromptPay\nสลิป: ${file.name} (จะแนบในแชต)\n\n${offer.active?'ราคาโปรถึง '+dateLabel(offer.endsAt)+'\n':''}โบนัส: 200 เครดิต NPAiRENDER ตามการตรวจและเปิดสิทธิ์\nยินยอมใช้ข้อมูลเพื่อยืนยันการสมัครและจัดการบัญชี/สิทธิ์ NPAiRENDER\nรบกวนตรวจยอดและเวลาชำระจากสลิป แล้วเปิดสิทธิ์ Academy ให้ด้วยครับ/ค่ะ`;
 $('messengerHandoff').hidden=false;await copy();$('messengerHandoff').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
});
$('copyBooking').addEventListener('click',copy);
try{const response=await fetch(new URL('./offer.json?v=academy-pass-20261205',import.meta.url),{cache:'no-store'});if(!response.ok)throw Error('Offer unavailable');config=await response.json();validateOffer(config);syncOffer();setInterval(syncOffer,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncOffer();});}catch{config=null;document.querySelectorAll('[data-countdown]').forEach(el=>{el.classList.add('expired');el.querySelector('[data-countdown-title]').textContent='ยังตรวจข้อมูลราคาไม่ได้';el.querySelector('[data-offer-end]').textContent='กรุณารีเฟรชหน้าเว็บ หรือติดต่อผู้สอนเพื่อตรวจราคา';});}
