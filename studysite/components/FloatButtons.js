import Icon from './home/Icon';
// Round call and WhatsApp buttons in the corner. Numbers come from Admin -> Settings; empty = hidden.
export default function FloatButtons({ phone, whatsapp }) {
  const tel = String(phone || '').replace(/[^+\d]/g, ''), wa = String(whatsapp || '').replace(/\D/g, '');
  const b = 'w-12 h-12 sm:w-14 sm:h-14 rounded-full border-[3px] border-white shadow-lg grid place-items-center text-white transition hover:scale-110';
  return (<div className="fixed right-4 bottom-5 z-20 flex flex-col gap-4">
    {tel && <a href={`tel:${tel}`} aria-label="Call us" className={b + ' bg-[#ffa500]'}><Icon name="phone" size={24} /></a>}
    {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={b + ' bg-[#12a80c]'}><Icon name="whatsapp" size={27} /></a>}</div>);
}
