// ==UserScript==
// @name                 Spotify Web - Copy track info to clipboard
// @name:es              Spotify Web - Copiar info de la canción
// @name:pt              Spotify Web - Copiar info da canción
// @name:it              Spotify Web - Copia l'informazione sul brano
// @name:fr              Spotify Web - Copier les informations de titre
// @name:zh-TW           Spotify Web - 複製歌曲信息
// @name:zh-CN           Spotify Web - 复制歌曲信息
// @name:zh              Spotify Web - 复制歌曲信息
// @name:ar              Spotify Web - انسخ معلومات الأغنية
// @name:iw              Spotify Web - העתקת מידע השיר
// @name:ru              Spotify Web - Копировать данные трека
// @name:id              Spotify Web - Salin Informasi Lagu
// @name:ms              Spotify Web - Salin Maklumat Lagu
// @name:de              Spotify Web - Songinformation kopieren
// @name:ja              Spotify Web - 曲情報をコピー
// @name:pl              Spotify Web - Skopiuj informacje o utworze
// @name:cs              Spotify Web - Kopírovat informace o skladbě
// @name:el              Spotify Web - Αντιγραφή πληροφοριών τραγουδιού
// @name:hu              Spotify Web - Dal adat másolása
// @name:tr              Spotify Web - Şarkı Bilgilerini Kopyala
// @name:th              Spotify Web - คัดลอกข้อมูลเพลง
// @name:vi              Spotify Web - Sao chép Thông tin Bài hát
// @name:sv              Spotify Web - Kopiera sånginfoen
// @name:nl              Spotify Web - Info van nummer kopiëren
// @description          Adds an entry in the context menu that copies the selected song name and artist to the clipboard
// @description:es       Agrega una entrada en el menú contextual que copia el nombre de la canción y el artista seleccionados al portapapeles
// @description:pt       Adiciona uma entrada no menu de contexto que copia o nome da música selecionada e o artista para a área de transferência
// @description:it       Aggiunge una voce nel menu contestuale che copia il nome del brano e l'artista selezionati negli appunti
// @description:fr       Ajoute une entrée dans le menu contextuel qui copie le nom de la chanson et l'artiste sélectionnés dans le presse-papiers
// @description:zh-TW    在上下文菜單中添加一個條目，該條目將選定的歌曲名稱和歌手複製到剪貼板
// @description:zh-CN    在上下文菜单中添加一个条目，将选定的歌曲名称和歌手复制到剪贴板
// @description:zh       在上下文菜单中添加一个条目，将选定的歌曲名称和歌手复制到剪贴板
// @description:ar       أضف إدخالاً في قائمة السياق ينسخ اسم الأغنية والفنان المحدد إلى الحافظة
// @description:iw       הוסף ערך בתפריט ההקשר שמעתיק ללוח הלוח את שם השיר והאמן שנבחרו
// @description:ru       Добавить пункт контекстного меню, копирующий имя выбранной песни и исполнителя в буфер обмена.
// @description:id       Tambahkan entri menu konteks yang menyalin nama lagu dan artis yang dipilih ke clipboard
// @description:ms       Tambahkan entri menu konteks yang menyalin nama lagu dan artis yang dipilih ke papan keratan
// @description:de       Fügt einen Eintrag im Kontextmenü hinzu, der den ausgewählten Songnamen und Interpreten in die Zwischenablage kopiert
// @description:ja       選択した曲名とアーティストをクリップボードにコピーするエントリをコンテキストメニューに追加します
// @description:pl       Dodaje wpis w menu kontekstowym, który kopiuje wybrany tytuł utworu i wykonawcę do schowka
// @description:cs       Přidá položku do místní nabídky, která zkopíruje název vybrané skladby a umělce do schránky
// @description:el       Προσθέτει μια καταχώριση στο μενού περιβάλλοντος που αντιγράφει το επιλεγμένο όνομα τραγουδιού και τον καλλιτέχνη στο πρόχειρο
// @description:hu       Hozzáad egy bejegyzést a helyi menübe, amely átmásolja a kiválasztott dal nevét és előadót a vágólapra
// @description:tr       Bağlam menüsüne seçili şarkı adını ve sanatçıyı panoya kopyalayan bir giriş ekler
// @description:th       เพิ่มรายการในเมนูบริบทที่คัดลอกชื่อเพลงและศิลปินที่เลือกไปยังคลิปบอร์ด
// @description:vi       Thêm một mục vào menu ngữ cảnh để sao chép tên bài hát và nghệ sĩ đã chọn vào khay nhớ tạm
// @description:sv       Lägger till en post i snabbmenyn som kopierar det valda låtnamnet och artisten till Urklipp
// @description:nl       Voegt een item toe aan het contextmenu dat de geselecteerde songnaam en artiest naar het klembord kopieert
// @namespace            https://openuserjs.org/users/cuzi
// @icon                 https://open.spotify.com/favicon.ico
// @version              28
// @license              MIT
// @copyright            2020, cuzi (https://openuserjs.org/users/cuzi)
// @require              https://code.jquery.com/jquery-4.1.0.js
// @grant                GM.setClipboard
// @grant                GM_setClipboard
// @match                https://open.spotify.com/*
// @sandbox              JavaScript
// ==/UserScript==

// ==OpenUserJS==
// @author       cuzi
// ==/OpenUserJS==

/* globals $, GM, GM_setClipboard, MouseEvent */
/* jshint asi: true, esversion: 8 */

'use strict';

(function () {
  const translations = {
    es: ['Copiar info de la canción', 'Copiado: %s'],
    pt: ['Copiar info da canción', 'Copiado: %s'],
    it: ['Copia l\'informazione', 'Copiato: %s'],
    fr: ['Copier les informations de titre', '%s copié'],
    'zh-HK': ['複製歌曲信息', '已復制: %s'],
    'zh-TW': ['複製歌曲信息', '已復制: %s'],
    zh: ['复制歌曲信息', '已複製: %s'],
    ar: ['انسخ معلومات الأغنية', '%s :تمّ نسخ'],
    iw: ['העתקת מידע השיר', '%s :הועתק'],
    ru: ['Копировать данные трека', 'Скопирована: %s'],
    id: ['Salin Informasi Lagu', 'Disalin: %s'],
    ms: ['Salin Maklumat Lagu', 'Disalin: %s'],
    de: ['Songinformation kopieren', '%s kopiert'],
    ja: ['曲情報をコピー', '%s をコピーしました'],
    pl: ['Skopiuj informacje o utworze', '%s skopiowano'],
    cs: ['Kopírovat informace o skladbě', '%s byl zkopírován'],
    el: ['Αντιγραφή πληροφοριών τραγουδιού', '%s αντιγράφηκε'],
    hu: ['Dal adat másolása', '%s másolva'],
    tr: ['Şarkı Bilgilerini Kopyala', '%s kopyalandı'],
    th: ['คัดลอกข้อมูลเพลง', '%s ไปที่คลิปบอร์ดแล้ว'],
    vi: ['Sao chép Thông tin Bài hát', '%s đã được sao chép'],
    sv: ['Kopiera sånginfoen', '%s kopierad'],
    nl: ['Info van nummer kopiëren', '%s gekopieerd'],
    en: ['Copy track info', 'Copied: %s']
  }
  let [menuString, copiedString] = translations.en

  const htmlTag = document.querySelector('html[lang]')
  if (htmlTag && htmlTag.lang in translations) {
    [menuString, copiedString] = translations[htmlTag.lang]
  } else {
    for (const lang in translations) {
      if (navigator.language.startsWith(lang)) {
        [menuString, copiedString] = translations[lang]
        break
      }
    }
  }

  let showInfoID
  const showInfo = function (str) {
    window.clearTimeout(showInfoID)
    if (!document.getElementById('copied_song_info_outer')) {
      document.head.appendChild(document.createElement('style')).innerHTML = `

      #copied_song_info_outer {
        margin: -32px calc(var(--panel-gap)*-1) 0;
        display: grid;
        grid-area: 1/1/now-playing-bar-start/-1;
        pointer-events: none;
        position: relative;
        z-index: 5;
      }

      #copied_song_info_inner {
        margin-bottom: 16px;
        place-self: end center;
        pointer-events: none;
        z-index: 100;
      }

      #copied_song_info_text {
        background: #2e77d0;
        border-radius: 8px;
        -webkit-box-shadow: 0 4px 12px 4px rgba(0,0,0,.5);
        box-shadow: 0 4px 12px 4px rgba(0,0,0,.5);
        color: #fff;
        display: inline-block;
        font-size: 16px;
        line-height: 20px;
        max-width: 450px;
        padding: 12px 36px;
        text-align: center;
        -webkit-transition: none .5s cubic-bezier(.3,0,.4,1);
        transition: none .5s cubic-bezier(.3,0,.4,1);
        transition-property: none;
        -webkit-transition-property: opacity;
        transition-property: opacity;
      }
      `

      const node = $('<div id="copied_song_info_outer"><div id="copied_song_info_inner"><div id="copied_song_info_text"></div></div></div>')

      if (document.querySelector('.Root [data-testid="now-playing-bar"]')) {
        $('.Root [data-testid="now-playing-bar"]').parent().after(node)
      } else {
        node.appendTo('.Root')
      }
    }
    const copiedSongInfoOuter = $('#copied_song_info_outer')
    const copiedSongInfoText = $('#copied_song_info_text')

    copiedSongInfoOuter.css('display', 'grid')
    copiedSongInfoText.css('opacity', 1)
    copiedSongInfoText.html(str.replace('\n', '<br>\n'))

    showInfoID = window.setTimeout(function () {
      copiedSongInfoText.css('opacity', 0)
      showInfoID = window.setTimeout(function () {
        copiedSongInfoOuter.css('display', 'none')
      }, 700)
    }, 4000)
  }

  const getSongTitle = function ($titlenodes) {
    let titleText

    if ($titlenodes && $titlenodes.length > 0) {
      titleText = $titlenodes.text()
      if (titleText && titleText.trim()) {
        return titleText.trim()
      }
    }

    if ($('.track-info__name').length > 0) {
      titleText = $('.track-info__name')[0].innerText
      if (titleText && titleText.trim()) {
        return titleText.trim()
      }
    }

    return ''
  }

  const getArtistName = function ($artistnodes) {
    let artistText

    if (typeof $artistnodes === 'string') {
      return $artistnodes.trim()
    }

    if ($artistnodes) {
      const artistTextNodes = $artistnodes.not((i, e) => e.className)
      if (artistTextNodes.length === 1) {
        artistText = artistTextNodes.text()
        if (artistText && artistText.trim()) {
          return artistText.trim()
        }
      } else if (artistTextNodes.length > 1) {
        artistText = artistTextNodes.map((i, e) => e.textContent.trim()).get()
        artistText = artistText.join(', ')
        return artistText.trim()
      }

      // In playlist:
      if ($artistnodes.find('.ellipsis-one-line').length > 0) {
        artistText = $artistnodes.find('.ellipsis-one-line')[0].innerText
        if (artistText && artistText.trim()) {
          return artistText.trim()
        }
      }
      if ($artistnodes.find('.standalone-ellipsis-one-line').length > 0) {
        artistText = $artistnodes.find('.standalone-ellipsis-one-line')[0].innerText
        if (artistText && artistText.trim()) {
          return artistText.trim()
        }
      }

      // Something else, just accumulate all artist links: <a href="/artist/ARTISTID">Artistname</a>
      if ($artistnodes.find('a[href*="/artist/"]').length > 0) {
        return $.map($artistnodes.find('a[href*="/artist/"]'), (element) => $(element).text().trim()).join(', ')
      }
    }

    if (document.location.pathname.startsWith('/artist/')) {
      if ($('.content.artist>div h1').length > 0) {
        artistText = $('.content.artist>div h1')[0].textContent
        if (artistText && artistText.trim()) {
          return artistText.trim()
        }
      } else {
        if ($('.Root main .contentSpacing [data-testid="adaptiveEntityTitle"]').length > 0) {
          artistText = $('.Root main .contentSpacing [data-testid="adaptiveEntityTitle"]')[0].textContent
          if (artistText && artistText.trim()) {
            return artistText.trim()
          }
        }
      }
    }

    if (document.location.pathname.startsWith('/album/') && document.querySelector('.os-content h1')) {
      artistText = document.querySelector('.os-content h1').textContent
      if (artistText && artistText.trim()) {
        return artistText.trim()
      }
    }

    if ($('.track-info__artists').length > 0) {
      artistText = $('.track-info__artists')[0].innerText
      if (artistText && artistText.trim()) {
        return artistText.trim()
      }
    }

    return ''
  }

  const findSongInfo = function ($row) {
    console.debug('findSongInfo for row', $row[0])
    let title = $row.find('.tracklist-name')
    if (title.length === 0 && $row.find('a[href*="/track/"]').length > 0) {
      title = $($row.find('a[href*="/track/"]')[0])
    }
    if (title.length === 0) {
      title = $row.find('div[data-testid="tracklist-row"] .standalone-ellipsis-one-line')
    }
    if (title.length === 0) {
      title = $row.find('div[role="gridcell"] img').parent().find('.standalone-ellipsis-one-line')
    }
    if (title.length === 0 && $row.hasClass('now-playing')) {
      title = $row.find('.ellipsis-one-line>.ellipsis-one-line').eq(0)
    }
    let artist = $row.find('.artists-album span')
    if (artist.length === 0 && $row.hasClass('now-playing')) {
      artist = $row.find('.ellipsis-one-line>.ellipsis-one-line').eq(1)
    }
    if ($row.find('[data-testid="now-playing-widget-v2-byline"] a[href*="/artist/"]').length > 0) {
      // Now playing bar
      artist = $row.find('[data-testid="now-playing-widget-v2-byline"] a[href*="/artist/"]')
      title = $row.find('a[data-testid="context-item-link"]')
    }

    // Queue sidebar
    if (artist.length === 0 && $row.find('[data-encore-id=listRowSubtitle]').length > 0) {
      title = $row.find('[data-encore-id=listRowTitle]')
      artist = $row.find('[data-encore-id=listRowSubtitle] a[href*="/artist/"]')
      if (artist.length === 0) {
        artist = $row.find('[data-encore-id=listRowSubtitle]')
      }
    }

    // Now playing sidebar
    if (artist.length === 0 && $row.parents('#Desktop_PanelContainer_Id').length > 0) {
      const nowPlayingSidebar = $row.parents('#Desktop_PanelContainer_Id')
      title = nowPlayingSidebar.find('a[draggable=true][href*="/album/"],a[draggable=true][href*="/track/"]')
      artist = nowPlayingSidebar.find('a[draggable=true][href*="/artist/"]')
    }

    if (artist.length === 0) {
      if ($row.find('.second-line').length !== 0) {
        artist = $row.find('.second-line') // in playlist
      }

      if (artist.length === 0 && $row.find('[class*="ListRowTitle__ListRowText"]').length !== 0) {
        // "Now playing view", the next in queue item
        title = $row.find('[class*="ListRowTitle__ListRowText"]')
        artist = $row.find('[class*="ListRowDetails__ListRowDetailText"]')
      }

      if (artist.length === 0 && $row.parents('[data-testid="NPV_Panel_OpenDiv"]').length !== 0) {
        // "Now playing view", the current playing item
        $row = $($row.parents('[data-testid="NPV_Panel_OpenDiv"]')[0]).find('[data-testid="minimized-track-visual-enhancement"]').parent()
        artist = $row.find('a[data-testid="context-item-info-artist"][href*="/artist/"],[data-testid="context-item-info-artist"] a[href*="/artist/"]')
        title = $row.find('[data-testid="context-item-info-title"] a[href*="/album/"],[data-testid="context-item-info-title"] a[href*="/track/"]')
      }

      const artistGridCell = $row.find('*[role="gridcell"] a[href*="/artist/"]')
      if (artistGridCell.length > 0) {
        // New playlist design
        artist = artistGridCell.parent()
        if (title.length === 0) {
          title = $(artistGridCell.parent().parent().find('span')[0])
        }
      }

      const artistContent = $('.content.artist>div h1')
      if (artistContent.length > 0 && artist.length === 0) {
        // Artist page
        artist = artistContent[0].textContent
      }
      const artistPageHeader = $('main>section[data-testid="artist-page"] [data-testid="adaptiveEntityTitle"]')
      if (artistPageHeader.length > 0 && artist.length === 0) {
        // Artist page
        artist = artistPageHeader[0].textContent
      }
    }

    if (title.length === 0 && artist.length === 0 && document.location.pathname.startsWith('/track/')) {
      // Single track page
      artist = $('section [data-testid="creator-link"][href*="/artist/"]')
      title = $('[data-testid=entityTitle] h1')
    }

    if (title && artist) {
      const titleText = getSongTitle(title)
      const artistText = getArtistName(artist)

      if (titleText && artistText) {
        return artistText + ' - ' + titleText
      }
    }

    return null
  }

  const populateContextMenu = function (ev) {
    console.debug('populateContextMenu')
    const $this = $(this)

    let prettyString = null

    if (document.querySelectorAll('.main-view-container [role="row"][aria-selected="true"]').length > 1) {
      // Multiple tracks selected
      $('.main-view-container [role="row"][aria-selected="true"]').each(function () {
        const songInfo = findSongInfo($(this))
        if (songInfo) {
          if (prettyString) {
            prettyString += '\n'
          } else {
            prettyString = ''
          }
          prettyString += songInfo
        }
      })
    } else {
      // Single track
      prettyString = findSongInfo($this)
    }

    let menu = $('.react-contextmenu--visible')
    if (!menu[0]) {
      menu = $('#context-menu-root')
    }
    if (!menu[0]) {
      menu = $('#context-menu')
    }

    if (prettyString && menu[0]) {
      // Create context menu entry
      let entry = menu.find('.gmcopytrackinfo')
      if (entry.length === 0 || !entry[0]) {
        const menuRow = menu.find('[data-encore-id="menu"] [data-encore-id="menuRow"]')

        // Add a divider before the new entry
        menu.find('[data-encore-id=menuDivider]').clone().appendTo(menuRow.parent())

        entry = $(`
          <div data-encore-id="menuRow" data-row-size="small" role="menuitem" tabindex="-1">
            <div class="d1" style="overflow:visible">
              <div style="filter: grayscale(100%);transform: scale(1.4);">🍝</div>
            </div>
            <div class="d2">
              <span dir="auto">
              ${menuString}
              </span>
            </div>
          </div>`)
          .appendTo(menuRow.parent())
          .on('click', function (ev) {
            // Copy string to clipboard
            const s = entry.data('gmcopy')
            if (typeof GM_setClipboard !== 'undefined') { // eslint-disable-line camelcase
              GM_setClipboard(s)
            } else if (GM.setClipboard) {
              GM.setClipboard(s)
            } else {
              navigator.clipboard.writeText(s)
            }

            // Close menu
            document.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))

            // Show modal alert
            let infoString = s
            if (s.split('\n').length > 2) {
              infoString = s.split('\n').slice(0, 2).join('\n') + '\n...'
            }
            showInfo(copiedString.replace('%s', infoString))
          })
          .on('mouseenter', function () {
            // Unselect all other entries in the menu
            $(this.parentNode).find('[data-hovered]').removeAttr('data-hovered')
            $(this.parentNode).find('[data-focused]').removeAttr('data-focused')

            this.dataset.hovered = 'true'
            this.dataset.focused = 'true'
          })
          .on('mouseleave', function () {
            delete this.dataset.hovered
            delete this.dataset.focused
          })

        // Copy classes from an existing entry
        entry.attr('class', menuRow.attr('class'))
        entry.addClass('gmcopytrackinfo')
        entry.find('.d1').attr('class', menuRow.find('>div').eq(0).attr('class'))
        entry.find('.d2 span').attr('class', menuRow.find('>div').eq(1).find('span').attr('class'))
        entry.find('.d2').attr('class', menuRow.find('>div').eq(1).attr('class'))
      }
      entry.data('gmcopy', prettyString)
      menu.css('margin-top', '-26px')
    }
  }

  const onContextMenu = function (ev) {
    // Wait for the React context menu to open
    const t = this
    window.setTimeout(function () {
      populateContextMenu.call(t, ev)
    }, 200)
  }

  let lastNode = null
  const searchForOpenContextMenu = function () {
    if (!document.querySelector('#context-menu [data-encore-id=menuRow]')) {
      return
    }
    const node = document.querySelector('[data-context-menu-open]')
    if (node && node !== lastNode) {
      lastNode = node
      populateContextMenu.call(node, null)
    }
  }

  const bindEvents = function () {
    // Remove all events and then reattach them
    $('*[data-testid="tracklist-row"],[data-testid="now-playing-widget-v2"]').off('.gmcopytrackinfo').on('contextmenu.gmcopytrackinfo', onContextMenu)
  }

  window.setTimeout(bindEvents, 500)

  window.setInterval(bindEvents, 1000)

  let searchIv = window.setInterval(searchForOpenContextMenu, 50)

  document.addEventListener('visibilitychange', function () {
    clearInterval(searchIv)
    if (!document.hidden) {
      searchIv = window.setInterval(searchForOpenContextMenu, 50)
    }
  })
  document.addEventListener('focus', function () {
    clearInterval(searchIv)
    if (!document.hidden) {
      searchIv = window.setInterval(searchForOpenContextMenu, 50)
    }
  })
})()
