/* BLOOK Living · preview of proposed structural warranty terms.
   The red stickers still belong to blook-seasons.js. Load this script last. */
(() => {
  'use strict';
  function install() {
    const lineup = document.querySelector('#collection #lineup');
    const inside = document.querySelector('#sheet #inside');
    const pillowCopy = document.querySelector('#pillow-experience .bk71-copy');
    const sofaCopy = document.querySelector('#sofa-experience .bk71-copy');
    const faq = document.querySelectorAll('.faq-item .faq-a');
    if ((!lineup && !faq.length) || document.getElementById('bw-terms')) return;

    const en = () => /^en\b/i.test(document.documentElement.lang);
    const t = (th, english) => en() ? english : th;
    const line = 'https://line.me/R/ti/p/@blookliving';
    const products = {
      pillow: {
        name: 'Argo Pillow',
        period: () => t('รับประกันโครงสร้าง 1 ปี', '1-year structural warranty'),
        example: () => t(
          'เช่น พ็อกเก็ตสปริงหักหรือเคลื่อนจนหมอนยุบเป็นจุดและไม่คืนรูปเมื่อยกศีรษะออก',
          'Examples include a broken or displaced pocket spring that leaves a lasting dip in the pillow after you lift your head.'
        ),
        wear: () => t('ปลอกหมอนเป็นขุยจากการซักตามปกติ', 'ordinary pilling of the washable cover')
      },
      sofa: {
        name: 'TOGO Sofa',
        period: () => t('รับประกันโครงสร้าง 3 ปี', '3-year structural warranty'),
        example: () => t(
          'เช่น ชุดสปริงหักหรือหลุดจากจุดยึด หรือเบาะยุบถาวรจนรองรับน้ำหนักไม่ได้ตามปกติ',
          'Examples include a spring breaking or coming loose, or a permanent collapse of the seat that affects support.'
        ),
        wear: () => t('รอยย่นของผ้าหรือรอยกดชั่วคราวที่คืนตัวได้', 'fabric creases or temporary impressions that spring back')
      }
    };

    const dialog = document.createElement('dialog');
    dialog.id = 'bw-terms';
    dialog.setAttribute('aria-labelledby','bw-title bw-period');
    dialog.setAttribute('aria-describedby','bw-draft');
    document.body.append(dialog);
    let opener;
    const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>';
    const item = (title, desc) => '<details><summary>' + title + '</summary><p>' + desc + '</p></details>';

    function showTerms(trigger) {
      const p = products[trigger.dataset.bwFor];
      if (!p || dialog.open) return;
      opener = trigger;
      dialog.lang = en() ? 'en' : 'th';
      const exceptions = item(
        t('กรณีใดอยู่นอกเงื่อนไข', 'What falls outside this warranty?'),
        t('การสึกหรอตามอายุ เช่น ' + p.wear() +
          ' รวมถึงความชอบเรื่องความนุ่ม ไม่อยู่ในประกันโครงสร้าง ส่วนอุบัติเหตุ การใช้งานผิดวิธี หรือการดัดแปลง จะยกเว้นเฉพาะความเสียหายที่เกิดจากเหตุนั้น ร้านจะประเมินปัญหาโครงสร้างอื่นแยกให้',
          'Normal wear such as ' + p.wear() +
          ', personal firmness preferences and damage caused by accidents, misuse or alterations are excluded. We assess unrelated structural issues separately.')
      );
      const help = item(
        t('วิธีแจ้งเคลมและหลักฐานที่ใช้', 'How do I make a claim?'),
        t('ติดต่อร้านที่ซื้อหรือ LINE @blookliving พร้อมเลขคำสั่งซื้อ ใบเสร็จ หรือหลักฐานอื่นที่ตรวจสอบได้ แจ้งอาการและแนบรูปหรือคลิปถ้าสะดวก ปิดข้อมูลส่วนตัวที่ไม่เกี่ยวข้องได้ ไม่ต้องมีคลิปแกะกล่องหรือกล่องเดิม โปรดรอคำแนะนำก่อนส่งสินค้า',
          'Contact the shop you bought from or LINE @blookliving. Share your order number, receipt or other verifiable proof of purchase. Describe the problem and include photos or a short video if convenient. Hide unrelated personal details. No unboxing video or original box is required. Please wait for return instructions.')
      );
      const solution = item(
        t('ซ่อม เปลี่ยน หรือคืนเงินอย่างไร', 'Repair, replacement or refund'),
        t('ร้านจะประเมินจากข้อมูลก่อนเพื่อลดการขนส่ง หากเข้าเงื่อนไข จะซ่อมหรือเปลี่ยนชิ้นส่วนให้กลับมาใช้งานได้ตามปกติ หากทำไม่ได้ภายในเวลาที่เหมาะสม จะตกลงเปลี่ยนสินค้าหรือคืนเงินกับลูกค้า หากไม่เข้าเงื่อนไข ร้านจะแจ้งเหตุผลและรับข้อมูลเพิ่มเติมเพื่อทบทวน',
          'We review the details first to avoid unnecessary shipping. For a covered defect, we repair the product or replace the affected part. If we cannot restore normal use within a reasonable time, we agree on a replacement or refund with you. If declined, we explain why and review any further evidence.')
      );
      const fees = item(
        t('ใครออกค่าขนส่งและค่าซ่อม', 'Who pays for shipping and repairs?'),
        t('เมื่อเข้าเงื่อนไข ร้านรับผิดชอบค่าอะไหล่ ค่าแรง และค่าขนส่งไปกลับที่จำเป็นตามวิธีที่ตกลงกัน หากต้องส่งตรวจ ร้านจะแจ้งขั้นตอนและค่าใช้จ่ายที่อาจเกิดขึ้นล่วงหน้า งานนอกประกันจะคิดค่าใช้จ่ายเมื่อแจ้งราคาและได้รับความยินยอมก่อนเท่านั้น',
          'For approved claims, we cover parts, labour and necessary two-way shipping by the agreed method. If an inspection is needed, we explain the process and any potential costs before shipping. Out-of-warranty work is charged only after you approve a quote.')
      );
      dialog.innerHTML =
        '<div class="bw-head"><div class="bw-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3.5 5.5v6q0 6 8.5 10.5 8.5-4.5 8.5-10.5v-6Z"/><path d="m8 11.5 2.7 2.8L16.5 9"/></svg>BLOOK · PRODUCT CARE</div>' +
        '<button type="button" class="bw-close" aria-label="' + t('ปิดเงื่อนไข','Close warranty terms') + '" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19"/></svg></button></div>' +
        '<div class="bw-text" tabindex="0" role="region" aria-labelledby="bw-period">' +
          '<h2 id="bw-title">' + p.name + '</h2>' +
          '<h3 id="bw-period">' + p.period() + '</h3>' +
          '<p id="bw-draft">' + t('ร่างเงื่อนไขเพื่อพิจารณา · ยังไม่ประกาศใช้','Proposed terms · Not yet in effect') + '</p>' +
          '<p class="bw-scope">' + t('เริ่มนับจากวันที่ได้รับสินค้า คุ้มครองข้อบกพร่องของวัสดุหรือการผลิตที่กระทบโครงสร้างเมื่อใช้งานตามปกติ ',
            'Coverage starts on delivery and applies to material or manufacturing defects affecting the structure under normal use. ') + p.example() + '</p>' +
          '<div class="bw-list">' + exceptions + help + solution + fees + '</div>' +
          '<p class="bw-rights">' + t('ร่างนี้ไม่ลดสิทธิที่ลูกค้าได้รับเมื่อซื้อสินค้า สิทธิตามกฎหมาย หรือสิทธิผ่านช่องทางที่สั่งซื้อ',
            'This draft preserves the terms promised at purchase, your legal rights and any rights through the sales platform.') + '</p>' +
        '</div><div class="bw-actions"><a href="' + line + '" target="_blank" rel="noopener noreferrer">' +
          t('สอบถาม BLOOK ทาง LINE','Contact BLOOK on LINE') + arrow + '</a></div>';
      dialog.querySelector('.bw-close').onclick = () => dialog.close();
      dialog.showModal();
      dialog.querySelector('.bw-text').scrollTop = 0;
    }
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (!dialog.open && opener?.isConnected) opener.focus({preventScroll:true});
    });
    function button(key, type) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.bwFor = key;
      b.className = 'bw-' + type;
      b.setAttribute('aria-haspopup','dialog');
      b.setAttribute('aria-controls',dialog.id);
      b.onclick = event => {
        event.stopPropagation();
        showTerms(b);
      };
      return b;
    }
    function update(b) {
      const p = products[b.dataset.bwFor];
      const description = t('ดูเงื่อนไข','View terms');
      const title = description + ' · ' + p.name + ' · ' + p.period();
      if (b.title === title) return;
      b.title = title;
      b.setAttribute('aria-label', title);
      if (b.classList.contains('bw-link')) b.textContent = description;
    }
    function link(host,key) {
      if (!host || host.querySelector('.bw-link')) return;
      host.append(button(key,'link'));
    }

    // Keep native button siblings. Nesting another button inside a zoom or
    // product button would break keyboard navigation and dispatch two actions.
    const active = new Map();
    function place(tag,b) {
      const control = tag.parentElement;
      const x = tag.offsetLeft + control.offsetLeft;
      const y = tag.offsetTop + control.offsetTop;
      const d = tag.offsetWidth;
      b.hidden = !d || (control.matches('.photo') && !tag.hasAttribute('data-placed'));
      if (!b.hidden) {
        const extra = Math.max(0, (44 - d) / 2);
        b.style.left = x - extra + 'px';
        b.style.top = y - extra + 'px';
        b.style.width = b.style.height = d + 'px';
      }
    }
    function layout() {
      active.forEach((b,tag) => place(tag,b));
    }
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(layout) : null;
    if (!resize) window.addEventListener('resize', layout, {passive:true});

    // Keep the badge separate from the zoom button and outside the rotating images.
    function pictureBadge(copy,key) {
      const panel=copy?.closest('.bk71')?.querySelector('.bk71-visual');
      const tag=lineup?.querySelector('.ny-warranty[data-item="'+key+'"]');
      if (!panel || !tag) return;
      let badge=panel.querySelector('.bw-sticker');
      if (!badge) {
        badge=button(key,'sticker');
        panel.append(badge);
      }
      if (badge.textContent!==tag.textContent) {
        const star=tag.cloneNode(true);
        star.setAttribute('aria-hidden','true');
        badge.replaceChildren(star);
      }
    }
    function sync() {
      pictureBadge(pillowCopy,'pillow');
      pictureBadge(sofaCopy,'sofa');
      active.forEach((b,tag) => {
        if (!tag.isConnected || b.dataset.bwFor !== tag.dataset.item || !b.isConnected) {
          resize?.unobserve(tag);
          if (tag.parentElement) resize?.unobserve(tag.parentElement);
          active.delete(tag);
          b.remove();
        }
      });
      document.querySelectorAll('#lineup .ny-warranty, #inside .photo .ny-warranty').forEach(tag => {
        const key = tag.dataset.item;
        if (!products[key] || active.has(tag)) return;
        const control = tag.closest('button.card,button.photo');
        if (!control) return;
        if (control.matches('.card') && !control.parentElement.matches('.bw-cell')) {
          const cell = document.createElement('span');
          cell.className = 'bw-cell';
          control.before(cell);
          cell.append(control);
        }
        const b = button(key,'hit');
        control.after(b);
        active.set(tag,b);
        resize?.observe(tag);
        resize?.observe(tag.parentElement);
      });
      const key = inside?.querySelector('.detail [data-configure]')?.dataset.configure;
      if (products[key]) {
        const fact = Array.from(inside.querySelectorAll('.facts strong')).find(h => /รับประกัน|warranty/i.test(h.textContent));
        link(fact?.parentElement,key);
      }
      link(pillowCopy?.querySelector('#bk71-p2'),'pillow');
      link(sofaCopy?.querySelector('#bk71-s2'),'sofa');
      faq.forEach(answer => {
        const text = answer.dataset.en || '';
        if (/warranty/i.test(text)) {
          if (/pillow/i.test(text)) link(answer.parentElement,'pillow');
          else if (/sofa|pocket spring/i.test(text)) link(answer.parentElement,'sofa');
        }
      });
      document.querySelectorAll('button[data-bw-for]').forEach(update);
      layout();
    }

    // Rerenders happen on product, language, frame and colour changes.
    const observer = new MutationObserver(records => {
      if (records.some(r => r.type !== 'attributes' || r.attributeName === 'lang' ||
          r.target.classList.contains('ny-warranty'))) sync();
    });
    [lineup, inside, pillowCopy, sofaCopy].forEach(el => {
      if (el) observer.observe(el, {childList:true,subtree:true,attributes:true,attributeFilter:['style','data-item','data-placed']});
    });
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
