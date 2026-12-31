window.__ModuleLoader__.load({
	id: "@huanlin/dsh-plugin-ya-workspace-sidebar",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let _deepseek_ai_cordis = require("@deepseek-ai/cordis");
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/dictionaries.ts
		const dicts = {
			ja: {
				workspaces: "ワークスペース",
				sessions: "セッション",
				recent: "最近のセッション",
				ungrouped: "未分類",
				newSession: "新しいセッション",
				untitled: "無題",
				addWorkspace: "ワークスペースを追加",
				addWorkspaceMenu: "ワークスペースを追加…",
				search: "セッションを検索",
				searchPlaceholder: "名前、キーワードで検索…",
				clearSearch: "検索をクリア",
				searching: "セッション履歴を検索中…",
				searchUnavailable: "内容検索は利用できません。名前の一致のみ表示します。",
				noMatches: "一致するセッションなし",
				noSessions: "セッションはまだありません",
				noWorkspaces: "ワークスペースはまだありません",
				loading: "ワークスペースを読み込み中…",
				rename: "名前を変更",
				renameWorkspace: "ワークスペースの名前を変更",
				renameSession: "セッションの名前を変更",
				deleteWorkspace: "ワークスペースを削除",
				deleteDescription: "「{name}」をワークスペース一覧から削除します。フォルダとセッション履歴は残ります。",
				fork: "セッションをフォーク",
				archive: "セッションをアーカイブ",
				archiveMode: "アーカイブモード",
				deleteMode: "削除モード",
				deleteSession: "セッションを削除",
				deleteSessionTitle: "セッションを削除",
				deleteSessionConfirm: "このセッションを削除しますか？一覧から削除され、元に戻せません。",
				toggleActionMode: "アーカイブ/削除モードを切り替え",
				actionModeLabel: "セッション操作",
				cancel: "キャンセル",
				confirm: "確認",
				retry: "選び直す",
				folderError: "フォルダを開けませんでした",
				workspaceName: "ワークスペース名",
				sessionName: "セッション名",
				count: "{n} 件のセッション",
				now: "たった今",
				minutes: "{n}分",
				hours: "{n}時間",
				days: "{n}日",
				months: "{n}か月",
				years: "{n}年",
				running: "実行中",
				waiting: "操作待ち",
				completed: "完了",
				collapse: "折りたたむ",
				expand: "展開",
				resizeRecent: "最近のセッションの高さをドラッグで調整",
				today: "今日",
				yesterday: "昨日",
				date: "{m}月{d}日",
				dateYear: "{y}年{m}月{d}日"
			},
			de: {
				workspaces: "Arbeitsbereiche",
				sessions: "Sitzungen",
				recent: "Letzte Sitzungen",
				ungrouped: "Nicht gruppiert",
				newSession: "Neue Sitzung",
				untitled: "Ohne Titel",
				addWorkspace: "Arbeitsbereich hinzufügen",
				addWorkspaceMenu: "Arbeitsbereich hinzufügen…",
				search: "Sitzungen durchsuchen",
				searchPlaceholder: "Name, Stichwörter suchen…",
				clearSearch: "Suche löschen",
				searching: "Sitzungsverlauf wird durchsucht…",
				searchUnavailable: "Inhaltssuche nicht verfügbar. Zeigt Namensübereinstimmungen.",
				noMatches: "Keine passenden Sitzungen",
				noSessions: "Noch keine Sitzungen",
				noWorkspaces: "Noch keine Arbeitsbereiche",
				loading: "Arbeitsbereiche werden geladen…",
				rename: "Umbenennen",
				renameWorkspace: "Arbeitsbereich umbenennen",
				renameSession: "Sitzung umbenennen",
				deleteWorkspace: "Arbeitsbereich löschen",
				deleteDescription: "„{name}\" wird aus der Arbeitsbereichsliste entfernt. Ordner und Sitzungsverläufe bleiben erhalten.",
				fork: "Sitzung forken",
				archive: "Sitzung archivieren",
				archiveMode: "Archivmodus",
				deleteMode: "Löschmodus",
				deleteSession: "Sitzung löschen",
				deleteSessionTitle: "Sitzung löschen",
				deleteSessionConfirm: "Diese Sitzung wirklich löschen? Sie wird aus der Liste entfernt. Dies kann nicht rückgängig gemacht werden.",
				toggleActionMode: "Archiv-/Löschmodus umschalten",
				actionModeLabel: "Sitzungsaktion",
				cancel: "Abbrechen",
				confirm: "Bestätigen",
				retry: "Neu wählen",
				folderError: "Ordner konnte nicht geöffnet werden",
				workspaceName: "Arbeitsbereichsname",
				sessionName: "Sitzungsname",
				count: "{n} Sitzungen",
				now: "gerade eben",
				minutes: "{n} Min",
				hours: "{n} h",
				days: "{n} Tage",
				months: "{n} Mon",
				years: "{n} J",
				running: "Läuft",
				waiting: "Wartet auf Eingabe",
				completed: "Abgeschlossen",
				collapse: "Einklappen",
				expand: "Ausklappen",
				resizeRecent: "Ziehen, um die Höhe des Bereichs „Letzte Sitzungen“ anzupassen",
				today: "Heute",
				yesterday: "Gestern",
				date: "{d}.{m}.",
				dateYear: "{d}.{m}.{y}"
			},
			fr: {
				workspaces: "Espaces de travail",
				sessions: "Sessions",
				recent: "Sessions récentes",
				ungrouped: "Non groupé",
				newSession: "Nouvelle session",
				untitled: "Sans titre",
				addWorkspace: "Ajouter un espace de travail",
				addWorkspaceMenu: "Ajouter un espace de travail…",
				search: "Rechercher des sessions",
				searchPlaceholder: "Rechercher un nom, des mots-clés…",
				clearSearch: "Effacer la recherche",
				searching: "Recherche dans l’historique des sessions…",
				searchUnavailable: "La recherche de contenu est indisponible. Affichage des correspondances de nom.",
				noMatches: "Aucune session correspondante",
				noSessions: "Aucune session pour l’instant",
				noWorkspaces: "Aucun espace de travail pour l’instant",
				loading: "Chargement des espaces de travail…",
				rename: "Renommer",
				renameWorkspace: "Renommer l’espace de travail",
				renameSession: "Renommer la session",
				deleteWorkspace: "Supprimer l’espace de travail",
				deleteDescription: "« {name} » sera retiré de la liste des espaces de travail. Le dossier et l’historique des sessions sont conservés.",
				fork: "Dupliquer la session",
				archive: "Archiver la session",
				archiveMode: "Mode archivage",
				deleteMode: "Mode suppression",
				deleteSession: "Supprimer la session",
				deleteSessionTitle: "Supprimer la session",
				deleteSessionConfirm: "Voulez-vous vraiment supprimer cette session ? Elle sera retirée de la liste. Cette action est irréversible.",
				toggleActionMode: "Basculer entre archivage/suppression",
				actionModeLabel: "Action de session",
				cancel: "Annuler",
				confirm: "Confirmer",
				retry: "Resélectionner",
				folderError: "Impossible d’ouvrir le dossier",
				workspaceName: "Nom de l’espace de travail",
				sessionName: "Nom de la session",
				count: "{n} sessions",
				now: "à l’instant",
				minutes: "{n} min",
				hours: "{n} h",
				days: "{n} j",
				months: "{n} mois",
				years: "{n} ans",
				running: "En cours",
				waiting: "En attente d’une action",
				completed: "Terminé",
				collapse: "Réduire",
				expand: "Développer",
				resizeRecent: "Faire glisser pour redimensionner la zone des sessions récentes",
				today: "Aujourd’hui",
				yesterday: "Hier",
				date: "{d}/{m}",
				dateYear: "{d}/{m}/{y}"
			},
			pt: {
				workspaces: "Espaços de trabalho",
				sessions: "Sessões",
				recent: "Sessões recentes",
				ungrouped: "Não agrupado",
				newSession: "Nova sessão",
				untitled: "Sem título",
				addWorkspace: "Adicionar espaço de trabalho",
				addWorkspaceMenu: "Adicionar espaço de trabalho…",
				search: "Pesquisar sessões",
				searchPlaceholder: "Pesquisar nome, palavras-chave…",
				clearSearch: "Limpar pesquisa",
				searching: "Pesquisando histórico de sessões…",
				searchUnavailable: "A pesquisa de conteúdo está indisponível. Exibindo correspondências de nome.",
				noMatches: "Nenhuma sessão correspondente",
				noSessions: "Nenhuma sessão ainda",
				noWorkspaces: "Nenhum espaço de trabalho ainda",
				loading: "Carregando espaços de trabalho…",
				rename: "Renomear",
				renameWorkspace: "Renomear espaço de trabalho",
				renameSession: "Renomear sessão",
				deleteWorkspace: "Excluir espaço de trabalho",
				deleteDescription: "Isto remove “{name}” da lista de espaços de trabalho. A pasta e os registros de sessão são mantidos.",
				fork: "Bifurcar sessão",
				archive: "Arquivar sessão",
				archiveMode: "Modo de arquivamento",
				deleteMode: "Modo de exclusão",
				deleteSession: "Excluir sessão",
				deleteSessionTitle: "Excluir sessão",
				deleteSessionConfirm: "Tem certeza de que deseja excluir esta sessão? Ela será removida da lista. Esta ação não pode ser desfeita.",
				toggleActionMode: "Alternar modo arquivar/excluir",
				actionModeLabel: "Ação de sessão",
				cancel: "Cancelar",
				confirm: "Confirmar",
				retry: "Escolher novamente",
				folderError: "Não foi possível abrir a pasta",
				workspaceName: "Nome do espaço de trabalho",
				sessionName: "Nome da sessão",
				count: "{n} sessões",
				now: "agora",
				minutes: "{n} min",
				hours: "{n} h",
				days: "{n} d",
				months: "{n} meses",
				years: "{n} anos",
				running: "Em andamento",
				waiting: "Aguardando interação",
				completed: "Concluído",
				collapse: "Recolher",
				expand: "Expandir",
				resizeRecent: "Arraste para redimensionar a área de sessões recentes",
				today: "Hoje",
				yesterday: "Ontem",
				date: "{d}/{m}",
				dateYear: "{d}/{m}/{y}"
			},
			ko: {
				workspaces: "작업 공간",
				sessions: "세션",
				recent: "최근 세션",
				ungrouped: "그룹 없음",
				newSession: "새 세션",
				untitled: "제목 없음",
				addWorkspace: "작업 공간 추가",
				addWorkspaceMenu: "작업 공간 추가…",
				search: "세션 검색",
				searchPlaceholder: "이름, 키워드 검색…",
				clearSearch: "검색 지우기",
				searching: "세션 기록 검색 중…",
				searchUnavailable: "내용 검색을 사용할 수 없습니다. 이름 일치만 표시합니다.",
				noMatches: "일치하는 세션 없음",
				noSessions: "아직 세션이 없습니다",
				noWorkspaces: "아직 작업 공간이 없습니다",
				loading: "작업 공간 불러오는 중…",
				rename: "이름 바꾸기",
				renameWorkspace: "작업 공간 이름 바꾸기",
				renameSession: "세션 이름 바꾸기",
				deleteWorkspace: "작업 공간 삭제",
				deleteDescription: "“{name}”을(를) 작업 공간 목록에서 제거합니다. 폴더와 세션 기록은 유지됩니다.",
				fork: "세션 포크",
				archive: "세션 보관",
				archiveMode: "보관 모드",
				deleteMode: "삭제 모드",
				deleteSession: "세션 삭제",
				deleteSessionTitle: "세션 삭제",
				deleteSessionConfirm: "이 세션을 삭제하시겠습니까? 목록에서 제거되며 되돌릴 수 없습니다.",
				toggleActionMode: "보관/삭제 모드 전환",
				actionModeLabel: "세션 작업",
				cancel: "취소",
				confirm: "확인",
				retry: "다시 선택",
				folderError: "폴더를 열 수 없음",
				workspaceName: "작업 공간 이름",
				sessionName: "세션 이름",
				count: "세션 {n}개",
				now: "방금",
				minutes: "{n}분",
				hours: "{n}시간",
				days: "{n}일",
				months: "{n}개월",
				years: "{n}년",
				running: "진행 중",
				waiting: "상호작용 대기 중",
				completed: "완료됨",
				collapse: "접기",
				expand: "펼치기",
				resizeRecent: "드래그하여 최근 세션 영역 높이 조절",
				today: "오늘",
				yesterday: "어제",
				date: "{m}월 {d}일",
				dateYear: "{y}년 {m}월 {d}일"
			},
			ar: {
				workspaces: "مساحات العمل",
				sessions: "الجلسات",
				recent: "الجلسات الأخيرة",
				ungrouped: "غير مجمّع",
				newSession: "جلسة جديدة",
				untitled: "بدون عنوان",
				addWorkspace: "إضافة مساحة عمل",
				addWorkspaceMenu: "إضافة مساحة عمل…",
				search: "البحث في الجلسات",
				searchPlaceholder: "ابحث بالاسم أو الكلمات المفتاحية…",
				clearSearch: "مسح البحث",
				searching: "جارٍ البحث في سجل الجلسات…",
				searchUnavailable: "البحث في المحتوى غير متاح. عرض تطابقات الأسماء فقط.",
				noMatches: "لا توجد جلسات مطابقة",
				noSessions: "لا توجد جلسات بعد",
				noWorkspaces: "لا توجد مساحات عمل بعد",
				loading: "جارٍ تحميل مساحات العمل…",
				rename: "إعادة تسمية",
				renameWorkspace: "إعادة تسمية مساحة العمل",
				renameSession: "إعادة تسمية الجلسة",
				deleteWorkspace: "حذف مساحة العمل",
				deleteDescription: "سيؤدي هذا إلى إزالة \"{name}\" من قائمة مساحات العمل. سيبقى المجلد وسجلات الجلسة محفوظين.",
				fork: "إنشاء نسخة من الجلسة",
				archive: "أرشفة الجلسة",
				archiveMode: "وضع الأرشفة",
				deleteMode: "وضع الحذف",
				deleteSession: "حذف الجلسة",
				deleteSessionTitle: "حذف الجلسة",
				deleteSessionConfirm: "هل أنت متأكد من حذف هذه الجلسة؟ ستُزال من القائمة ولا يمكن التراجع عن هذا الإجراء.",
				toggleActionMode: "تبديل وضع الأرشفة/الحذف",
				actionModeLabel: "إجراء الجلسة",
				cancel: "إلغاء",
				confirm: "تأكيد",
				retry: "إعادة الاختيار",
				folderError: "تعذّر فتح المجلد",
				workspaceName: "اسم مساحة العمل",
				sessionName: "اسم الجلسة",
				count: "{n} جلسات",
				now: "الآن",
				minutes: "{n} دقيقة",
				hours: "{n} ساعة",
				days: "{n} يوم",
				months: "{n} شهر",
				years: "{n} سنة",
				running: "قيد التنفيذ",
				waiting: "بانتظار التفاعل",
				completed: "مكتمل",
				collapse: "طي",
				expand: "توسيع",
				resizeRecent: "اسحب لضبط ارتفاع منطقة الجلسات الأخيرة",
				today: "اليوم",
				yesterday: "أمس",
				date: "{m}/{d}",
				dateYear: "{m}/{d}/{y}"
			},
			hi: {
				workspaces: "कार्यक्षेत्र",
				sessions: "सत्र",
				recent: "हाल के सत्र",
				ungrouped: "असमूहीकृत",
				newSession: "नया सत्र",
				untitled: "बिना शीर्षक",
				addWorkspace: "कार्यक्षेत्र जोड़ें",
				addWorkspaceMenu: "कार्यक्षेत्र जोड़ें…",
				search: "सत्र खोजें",
				searchPlaceholder: "नाम, कीवर्ड खोजें…",
				clearSearch: "खोज साफ़ करें",
				searching: "सत्र इतिहास खोजा जा रहा है…",
				searchUnavailable: "सामग्री खोज उपलब्ध नहीं है। केवल नाम मिलान दिखाए जा रहे हैं।",
				noMatches: "कोई मिलान सत्र नहीं",
				noSessions: "अभी कोई सत्र नहीं",
				noWorkspaces: "अभी कोई कार्यक्षेत्र नहीं",
				loading: "कार्यक्षेत्र लोड हो रहे हैं…",
				rename: "नाम बदलें",
				renameWorkspace: "कार्यक्षेत्र का नाम बदलें",
				renameSession: "सत्र का नाम बदलें",
				deleteWorkspace: "कार्यक्षेत्र हटाएँ",
				deleteDescription: "यह \"{name}\" को कार्यक्षेत्र सूची से हटा देगा। फ़ोल्डर और सत्र रिकॉर्ड रहेंगे।",
				fork: "सत्र फ़ोर्क करें",
				archive: "सत्र संग्रह करें",
				archiveMode: "संग्रह मोड",
				deleteMode: "हटाने का मोड",
				deleteSession: "सत्र हटाएँ",
				deleteSessionTitle: "सत्र हटाएँ",
				deleteSessionConfirm: "क्या आप वाकई इस सत्र को हटाना चाहते हैं? यह सूची से हट जाएगा। इसे पूर्ववत नहीं किया जा सकता।",
				toggleActionMode: "संग्रह/हटाएँ मोड टॉगल करें",
				actionModeLabel: "सत्र क्रिया",
				cancel: "रद्द करें",
				confirm: "पुष्टि करें",
				retry: "फिर से चुनें",
				folderError: "फ़ोल्डर नहीं खोला जा सका",
				workspaceName: "कार्यक्षेत्र का नाम",
				sessionName: "सत्र का नाम",
				count: "{n} सत्र",
				now: "अभी",
				minutes: "{n} मिनट",
				hours: "{n} घंटे",
				days: "{n} दिन",
				months: "{n} महीने",
				years: "{n} वर्ष",
				running: "चल रहा है",
				waiting: "इंटरैक्शन की प्रतीक्षा में",
				completed: "पूर्ण",
				collapse: "संक्षिप्त करें",
				expand: "विस्तार करें",
				resizeRecent: "हाल के सेशन क्षेत्र की ऊँचाई समायोजित करने के लिए खींचें",
				today: "आज",
				yesterday: "कल",
				date: "{d}/{m}",
				dateYear: "{d}/{m}/{y}"
			},
			id: {
				workspaces: "Ruang kerja",
				sessions: "Sesi",
				recent: "Sesi terbaru",
				ungrouped: "Tidak dikelompokkan",
				newSession: "Sesi baru",
				untitled: "Tanpa judul",
				addWorkspace: "Tambah ruang kerja",
				addWorkspaceMenu: "Tambah ruang kerja…",
				search: "Cari sesi",
				searchPlaceholder: "Cari nama, kata kunci…",
				clearSearch: "Bersihkan pencarian",
				searching: "Mencari riwayat sesi…",
				searchUnavailable: "Pencarian konten tidak tersedia. Hanya mencocokkan nama.",
				noMatches: "Tidak ada sesi yang cocok",
				noSessions: "Belum ada sesi",
				noWorkspaces: "Belum ada ruang kerja",
				loading: "Memuat ruang kerja…",
				rename: "Ganti nama",
				renameWorkspace: "Ganti nama ruang kerja",
				renameSession: "Ganti nama sesi",
				deleteWorkspace: "Hapus ruang kerja",
				deleteDescription: "Ini menghapus “{name}” dari daftar ruang kerja. Folder dan riwayat sesi tetap tersimpan.",
				fork: "Fork sesi",
				archive: "Arsipkan sesi",
				archiveMode: "Mode arsip",
				deleteMode: "Mode hapus",
				deleteSession: "Hapus sesi",
				deleteSessionTitle: "Hapus sesi",
				deleteSessionConfirm: "Yakin ingin menghapus sesi ini? Sesi akan dihapus dari daftar. Tindakan ini tidak dapat dibatalkan.",
				toggleActionMode: "Ganti mode arsip/hapus",
				actionModeLabel: "Tindakan sesi",
				cancel: "Batal",
				confirm: "Konfirmasi",
				retry: "Pilih lagi",
				folderError: "Gagal membuka folder",
				workspaceName: "Nama ruang kerja",
				sessionName: "Nama sesi",
				count: "{n} sesi",
				now: "baru saja",
				minutes: "{n} mnt",
				hours: "{n} jam",
				days: "{n} hari",
				months: "{n} bln",
				years: "{n} thn",
				running: "Berjalan",
				waiting: "Menunggu interaksi",
				completed: "Selesai",
				collapse: "Ciutkan",
				expand: "Bentangkan",
				resizeRecent: "Seret untuk mengatur tinggi area sesi terbaru",
				today: "Hari ini",
				yesterday: "Kemarin",
				date: "{d}/{m}",
				dateYear: "{d}/{m}/{y}"
			},
			tr: {
				workspaces: "Çalışma alanları",
				sessions: "Oturumlar",
				recent: "Son oturumlar",
				ungrouped: "Gruplanmamış",
				newSession: "Yeni oturum",
				untitled: "Adsız",
				addWorkspace: "Çalışma alanı ekle",
				addWorkspaceMenu: "Çalışma alanı ekle…",
				search: "Oturumları ara",
				searchPlaceholder: "İsim, anahtar kelime ara…",
				clearSearch: "Aramayı temizle",
				searching: "Oturum geçmişi aranıyor…",
				searchUnavailable: "İçerik araması kullanılamıyor. Yalnızca isim eşleşmeleri gösteriliyor.",
				noMatches: "Eşleşen oturum yok",
				noSessions: "Henüz oturum yok",
				noWorkspaces: "Henüz çalışma alanı yok",
				loading: "Çalışma alanları yükleniyor…",
				rename: "Yeniden adlandır",
				renameWorkspace: "Çalışma alanını yeniden adlandır",
				renameSession: "Oturumu yeniden adlandır",
				deleteWorkspace: "Çalışma alanını sil",
				deleteDescription: "Bu, “{name}” öğesini çalışma alanı listesinden kaldırır. Klasör ve oturum kayıtları kalır.",
				fork: "Oturumu çatalla",
				archive: "Oturumu arşivle",
				archiveMode: "Arşiv modu",
				deleteMode: "Silme modu",
				deleteSession: "Oturumu sil",
				deleteSessionTitle: "Oturumu sil",
				deleteSessionConfirm: "Bu oturumu silmek istediğinize emin misiniz? Listeden kaldırılacaktır. Bu işlem geri alınamaz.",
				toggleActionMode: "Arşiv/silme modunu değiştir",
				actionModeLabel: "Oturum işlemi",
				cancel: "İptal",
				confirm: "Onayla",
				retry: "Yeniden seç",
				folderError: "Klasör açılamadı",
				workspaceName: "Çalışma alanı adı",
				sessionName: "Oturum adı",
				count: "{n} oturum",
				now: "az önce",
				minutes: "{n} dk",
				hours: "{n} sa",
				days: "{n} gün",
				months: "{n} ay",
				years: "{n} yıl",
				running: "Devam ediyor",
				waiting: "Etkileşim bekleniyor",
				completed: "Tamamlandı",
				collapse: "Daralt",
				expand: "Genişlet",
				resizeRecent: "Son oturumlar alanının yüksekliğini sürükleyerek ayarlayın",
				today: "Bugün",
				yesterday: "Dün",
				date: "{d}.{m}",
				dateYear: "{d}.{m}.{y}"
			},
			vi: {
				workspaces: "Không gian làm việc",
				sessions: "Phiên",
				recent: "Phiên gần đây",
				ungrouped: "Chưa nhóm",
				newSession: "Phiên mới",
				untitled: "Không tiêu đề",
				addWorkspace: "Thêm không gian làm việc",
				addWorkspaceMenu: "Thêm không gian làm việc…",
				search: "Tìm kiếm phiên",
				searchPlaceholder: "Tìm tên, từ khóa…",
				clearSearch: "Xóa tìm kiếm",
				searching: "Đang tìm kiếm lịch sử phiên…",
				searchUnavailable: "Tìm kiếm nội dung không khả dụng. Chỉ hiển thị kết quả khớp tên.",
				noMatches: "Không có phiên phù hợp",
				noSessions: "Chưa có phiên nào",
				noWorkspaces: "Chưa có không gian làm việc nào",
				loading: "Đang tải không gian làm việc…",
				rename: "Đổi tên",
				renameWorkspace: "Đổi tên không gian làm việc",
				renameSession: "Đổi tên phiên",
				deleteWorkspace: "Xóa không gian làm việc",
				deleteDescription: "Thao tác này sẽ xóa “{name}” khỏi danh sách không gian làm việc. Thư mục và nhật ký phiên vẫn được giữ.",
				fork: "Nhân bản phiên",
				archive: "Lưu trữ phiên",
				archiveMode: "Chế độ lưu trữ",
				deleteMode: "Chế độ xóa",
				deleteSession: "Xóa phiên",
				deleteSessionTitle: "Xóa phiên",
				deleteSessionConfirm: "Bạn có chắc muốn xóa phiên này? Phiên sẽ bị xóa khỏi danh sách. Hành động này không thể hoàn tác.",
				toggleActionMode: "Chuyển chế độ lưu trữ/xóa",
				actionModeLabel: "Thao tác phiên",
				cancel: "Hủy",
				confirm: "Xác nhận",
				retry: "Chọn lại",
				folderError: "Không thể mở thư mục",
				workspaceName: "Tên không gian làm việc",
				sessionName: "Tên phiên",
				count: "{n} phiên",
				now: "vừa xong",
				minutes: "{n} phút",
				hours: "{n} giờ",
				days: "{n} ngày",
				months: "{n} tháng",
				years: "{n} năm",
				running: "Đang chạy",
				waiting: "Đang chờ tương tác",
				completed: "Hoàn tất",
				collapse: "Thu gọn",
				expand: "Mở rộng",
				resizeRecent: "Kéo để điều chỉnh chiều cao vùng phiên gần đây",
				today: "Hôm nay",
				yesterday: "Hôm qua",
				date: "{d}/{m}",
				dateYear: "{d}/{m}/{y}"
			},
			th: {
				workspaces: "พื้นที่ทำงาน",
				sessions: "เซสชัน",
				recent: "เซสชันล่าสุด",
				ungrouped: "ไม่จัดกลุ่ม",
				newSession: "เซสชันใหม่",
				untitled: "ไม่มีชื่อ",
				addWorkspace: "เพิ่มพื้นที่ทำงาน",
				addWorkspaceMenu: "เพิ่มพื้นที่ทำงาน…",
				search: "ค้นหาเซสชัน",
				searchPlaceholder: "ค้นหาชื่อ คำสำคัญ…",
				clearSearch: "ล้างการค้นหา",
				searching: "กำลังค้นหาประวัติเซสชัน…",
				searchUnavailable: "การค้นหาเนื้อหาไม่พร้อมใช้งาน แสดงเฉพาะชื่อที่ตรงกัน",
				noMatches: "ไม่พบเซสชันที่ตรงกัน",
				noSessions: "ยังไม่มีเซสชัน",
				noWorkspaces: "ยังไม่มีพื้นที่ทำงาน",
				loading: "กำลังโหลดพื้นที่ทำงาน…",
				rename: "เปลี่ยนชื่อ",
				renameWorkspace: "เปลี่ยนชื่อพื้นที่ทำงาน",
				renameSession: "เปลี่ยนชื่อเซสชัน",
				deleteWorkspace: "ลบพื้นที่ทำงาน",
				deleteDescription: "การดำเนินการนี้จะนำ “{name}” ออกจากรายการพื้นที่ทำงาน โฟลเดอร์และบันทึกเซสชันจะยังคงอยู่",
				fork: "แยกสาขาเซสชัน",
				archive: "เก็บถาวรเซสชัน",
				archiveMode: "โหมดเก็บถาวร",
				deleteMode: "โหมดลบ",
				deleteSession: "ลบเซสชัน",
				deleteSessionTitle: "ลบเซสชัน",
				deleteSessionConfirm: "คุณแน่ใจหรือไม่ว่าต้องการลบเซสชันนี้ จะถูกลบออกจากรายการและไม่สามารถย้อนกลับได้",
				toggleActionMode: "สลับโหมดเก็บถาวร/ลบ",
				actionModeLabel: "การจัดการเซสชัน",
				cancel: "ยกเลิก",
				confirm: "ยืนยัน",
				retry: "เลือกใหม่",
				folderError: "ไม่สามารถเปิดโฟลเดอร์ได้",
				workspaceName: "ชื่อพื้นที่ทำงาน",
				sessionName: "ชื่อเซสชัน",
				count: "{n} เซสชัน",
				now: "เมื่อสักครู่",
				minutes: "{n} นาที",
				hours: "{n} ชั่วโมง",
				days: "{n} วัน",
				months: "{n} เดือน",
				years: "{n} ปี",
				running: "กำลังดำเนินการ",
				waiting: "รอปฏิสัมพันธ์",
				completed: "เสร็จสิ้น",
				collapse: "ย่อ",
				expand: "ขยาย",
				resizeRecent: "ลากเพื่อปรับความสูงของพื้นที่เซสชันล่าสุด",
				today: "วันนี้",
				yesterday: "เมื่อวาน",
				date: "{d}/{m}",
				dateYear: "{d}/{m}/{y}"
			},
			ru: {
				workspaces: "Рабочие области",
				sessions: "Сеансы",
				recent: "Недавние сеансы",
				ungrouped: "Без группы",
				newSession: "Новый сеанс",
				untitled: "Без названия",
				addWorkspace: "Добавить рабочую область",
				addWorkspaceMenu: "Добавить рабочую область…",
				search: "Поиск сеансов",
				searchPlaceholder: "Искать по имени, ключевым словам…",
				clearSearch: "Очистить поиск",
				searching: "Поиск по истории сеансов…",
				searchUnavailable: "Поиск по содержимому недоступен. Показываем совпадения по имени.",
				noMatches: "Нет подходящих сеансов",
				noSessions: "Пока нет сеансов",
				noWorkspaces: "Пока нет рабочих областей",
				loading: "Загрузка рабочих областей…",
				rename: "Переименовать",
				renameWorkspace: "Переименовать рабочую область",
				renameSession: "Переименовать сеанс",
				deleteWorkspace: "Удалить рабочую область",
				deleteDescription: "«{name}» будет удалён из списка рабочих областей. Папка и записи сеансов сохранятся.",
				fork: "Ответвить сеанс",
				archive: "Архивировать сеанс",
				archiveMode: "Режим архивации",
				deleteMode: "Режим удаления",
				deleteSession: "Удалить сеанс",
				deleteSessionTitle: "Удалить сеанс",
				deleteSessionConfirm: "Удалить этот сеанс? Он будет убран из списка. Действие необратимо.",
				toggleActionMode: "Переключить режим архивации/удаления",
				actionModeLabel: "Действие с сеансом",
				cancel: "Отмена",
				confirm: "Подтвердить",
				retry: "Выбрать заново",
				folderError: "Не удалось открыть папку",
				workspaceName: "Название рабочей области",
				sessionName: "Название сеанса",
				count: "{n} сеансов",
				now: "только что",
				minutes: "{n} мин",
				hours: "{n} ч",
				days: "{n} дн",
				months: "{n} мес",
				years: "{n} г",
				running: "Выполняется",
				waiting: "Ожидает действий",
				completed: "Завершён",
				collapse: "Свернуть",
				expand: "Развернуть",
				resizeRecent: "Перетащите, чтобы изменить высоту области недавних сессий",
				today: "Сегодня",
				yesterday: "Вчера",
				date: "{d}.{m}",
				dateYear: "{d}.{m}.{y}"
			},
			it: {
				workspaces: "Aree di lavoro",
				sessions: "Sessioni",
				recent: "Sessioni recenti",
				ungrouped: "Non raggruppati",
				newSession: "Nuova sessione",
				untitled: "Senza titolo",
				addWorkspace: "Aggiungi area di lavoro",
				addWorkspaceMenu: "Aggiungi area di lavoro…",
				search: "Cerca sessioni",
				searchPlaceholder: "Cerca nome, parole chiave…",
				clearSearch: "Cancella ricerca",
				searching: "Ricerca nella cronologia delle sessioni…",
				searchUnavailable: "La ricerca dei contenuti non è disponibile. Visualizzati solo i nomi corrispondenti.",
				noMatches: "Nessuna sessione corrispondente",
				noSessions: "Nessuna sessione per ora",
				noWorkspaces: "Nessuna area di lavoro per ora",
				loading: "Caricamento aree di lavoro…",
				rename: "Rinomina",
				renameWorkspace: "Rinomina area di lavoro",
				renameSession: "Rinomina sessione",
				deleteWorkspace: "Elimina area di lavoro",
				deleteDescription: "Questo rimuove “{name}” dall’elenco delle aree di lavoro. La cartella e i log delle sessioni restano.",
				fork: "Duplica sessione",
				archive: "Archivia sessione",
				archiveMode: "Modalità archivio",
				deleteMode: "Modalità eliminazione",
				deleteSession: "Elimina sessione",
				deleteSessionTitle: "Elimina sessione",
				deleteSessionConfirm: "Vuoi davvero eliminare questa sessione? Verrà rimossa dall’elenco. L’operazione non può essere annullata.",
				toggleActionMode: "Commuta modalità archiviazione/eliminazione",
				actionModeLabel: "Azione sessione",
				cancel: "Annulla",
				confirm: "Conferma",
				retry: "Scegli di nuovo",
				folderError: "Impossibile aprire la cartella",
				workspaceName: "Nome area di lavoro",
				sessionName: "Nome sessione",
				count: "{n} sessioni",
				now: "adesso",
				minutes: "{n} min",
				hours: "{n} h",
				days: "{n} g",
				months: "{n} mesi",
				years: "{n} anni",
				running: "In corso",
				waiting: "In attesa di interazione",
				completed: "Completata",
				collapse: "Comprimi",
				expand: "Espandi",
				resizeRecent: "Trascina per ridimensionare l’area delle sessioni recenti",
				today: "Oggi",
				yesterday: "Ieri",
				date: "{d}/{m}",
				dateYear: "{d}/{m}/{y}"
			},
			nl: {
				workspaces: "Werkruimten",
				sessions: "Sessies",
				recent: "Recente sessies",
				ungrouped: "Niet gegroepeerd",
				newSession: "Nieuwe sessie",
				untitled: "Zonder titel",
				addWorkspace: "Werkruimte toevoegen",
				addWorkspaceMenu: "Werkruimte toevoegen…",
				search: "Sessies zoeken",
				searchPlaceholder: "Zoeken op naam, trefwoorden…",
				clearSearch: "Zoekopdracht wissen",
				searching: "Sessiegeschiedenis doorzoeken…",
				searchUnavailable: "Inhoud zoeken is niet beschikbaar. Er worden alleen naamovereenkomsten getoond.",
				noMatches: "Geen overeenkomende sessies",
				noSessions: "Nog geen sessies",
				noWorkspaces: "Nog geen werkruimten",
				loading: "Werkruimten laden…",
				rename: "Hernoemen",
				renameWorkspace: "Werkruimte hernoemen",
				renameSession: "Sessie hernoemen",
				deleteWorkspace: "Werkruimte verwijderen",
				deleteDescription: "Hiermee wordt “{name}” uit de werkruimtelijst verwijderd. De map en sessielogboeken blijven behouden.",
				fork: "Sessie forken",
				archive: "Sessie archiveren",
				archiveMode: "Archiefmodus",
				deleteMode: "Verwijdermodus",
				deleteSession: "Sessie verwijderen",
				deleteSessionTitle: "Sessie verwijderen",
				deleteSessionConfirm: "Weet je zeker dat je deze sessie wilt verwijderen? Deze wordt uit de lijst verwijderd. Dit kan niet ongedaan worden gemaakt.",
				toggleActionMode: "Archief-/verwijdermodus wisselen",
				actionModeLabel: "Sessieactie",
				cancel: "Annuleren",
				confirm: "Bevestigen",
				retry: "Opnieuw kiezen",
				folderError: "Map kon niet worden geopend",
				workspaceName: "Naam werkruimte",
				sessionName: "Naam sessie",
				count: "{n} sessies",
				now: "zojuist",
				minutes: "{n} min",
				hours: "{n} u",
				days: "{n} d",
				months: "{n} mnd",
				years: "{n} jr",
				running: "Bezig",
				waiting: "Wacht op interactie",
				completed: "Voltooid",
				collapse: "Inklappen",
				expand: "Uitklappen",
				resizeRecent: "Sleep om de hoogte van het gebied met recente sessies aan te passen",
				today: "Vandaag",
				yesterday: "Gisteren",
				date: "{d}-{m}",
				dateYear: "{d}-{m}-{y}"
			},
			sv: {
				workspaces: "Arbetsytor",
				sessions: "Sessioner",
				recent: "Senaste sessionerna",
				ungrouped: "Ogrupperat",
				newSession: "Ny session",
				untitled: "Namnlös",
				addWorkspace: "Lägg till arbetsyta",
				addWorkspaceMenu: "Lägg till arbetsyta…",
				search: "Sök sessioner",
				searchPlaceholder: "Sök namn, nyckelord…",
				clearSearch: "Rensa sökning",
				searching: "Söker sessionshistorik…",
				searchUnavailable: "Innehållssökning är inte tillgänglig. Visar endast namnträffar.",
				noMatches: "Inga matchande sessioner",
				noSessions: "Inga sessioner ännu",
				noWorkspaces: "Inga arbetsytor ännu",
				loading: "Läser in arbetsytor…",
				rename: "Byt namn",
				renameWorkspace: "Byt namn på arbetsyta",
				renameSession: "Byt namn på session",
				deleteWorkspace: "Ta bort arbetsyta",
				deleteDescription: "Detta tar bort “{name}” från arbetsytelistan. Mappen och sessionsloggarna behålls.",
				fork: "Förgrena session",
				archive: "Arkivera session",
				archiveMode: "Arkivläge",
				deleteMode: "Raderingsläge",
				deleteSession: "Ta bort session",
				deleteSessionTitle: "Ta bort session",
				deleteSessionConfirm: "Är du säker på att du vill ta bort denna session? Den tas bort från listan. Detta kan inte ångras.",
				toggleActionMode: "Växla arkiv-/raderingsläge",
				actionModeLabel: "Sessionsåtgärd",
				cancel: "Avbryt",
				confirm: "Bekräfta",
				retry: "Välj igen",
				folderError: "Kunde inte öppna mappen",
				workspaceName: "Arbetsytans namn",
				sessionName: "Sessionens namn",
				count: "{n} sessioner",
				now: "just nu",
				minutes: "{n} min",
				hours: "{n} tim",
				days: "{n} dgr",
				months: "{n} mån",
				years: "{n} år",
				running: "Pågår",
				waiting: "Väntar på interaktion",
				completed: "Slutförd",
				collapse: "Fäll ihop",
				expand: "Fäll ut",
				resizeRecent: "Dra för att justera höjden på området för senaste sessioner",
				today: "Idag",
				yesterday: "Igår",
				date: "{d}/{m}",
				dateYear: "{d}/{m}/{y}"
			},
			pl: {
				workspaces: "Obszary robocze",
				sessions: "Sesje",
				recent: "Ostatnie sesje",
				ungrouped: "Niezgrupowane",
				newSession: "Nowa sesja",
				untitled: "Bez tytułu",
				addWorkspace: "Dodaj obszar roboczy",
				addWorkspaceMenu: "Dodaj obszar roboczy…",
				search: "Szukaj sesji",
				searchPlaceholder: "Szukaj nazwy, słów kluczowych…",
				clearSearch: "Wyczyść wyszukiwanie",
				searching: "Trwa przeszukiwanie historii sesji…",
				searchUnavailable: "Wyszukiwanie treści jest niedostępne. Pokazujemy tylko dopasowania nazw.",
				noMatches: "Brak pasujących sesji",
				noSessions: "Brak sesji",
				noWorkspaces: "Brak obszarów roboczych",
				loading: "Wczytywanie obszarów roboczych…",
				rename: "Zmień nazwę",
				renameWorkspace: "Zmień nazwę obszaru roboczego",
				renameSession: "Zmień nazwę sesji",
				deleteWorkspace: "Usuń obszar roboczy",
				deleteDescription: "Spowoduje usunięcie „{name}” z listy obszarów roboczych. Folder i logi sesji zostaną zachowane.",
				fork: "Rozwidlij sesję",
				archive: "Zarchiwizuj sesję",
				archiveMode: "Tryb archiwizacji",
				deleteMode: "Tryb usuwania",
				deleteSession: "Usuń sesję",
				deleteSessionTitle: "Usuń sesję",
				deleteSessionConfirm: "Na pewno usunąć tę sesję? Zostanie usunięta z listy. Tej operacji nie można cofnąć.",
				toggleActionMode: "Przełącz tryb archiwizacji/usuwania",
				actionModeLabel: "Akcja sesji",
				cancel: "Anuluj",
				confirm: "Potwierdź",
				retry: "Wybierz ponownie",
				folderError: "Nie można otworzyć folderu",
				workspaceName: "Nazwa obszaru roboczego",
				sessionName: "Nazwa sesji",
				count: "{n} sesji",
				now: "przed chwilą",
				minutes: "{n} min",
				hours: "{n} godz.",
				days: "{n} dni",
				months: "{n} mies.",
				years: "{n} lat",
				running: "W trakcie",
				waiting: "Oczekuje na interakcję",
				completed: "Zakończono",
				collapse: "Zwiń",
				expand: "Rozwiń",
				resizeRecent: "Przeciągnij, aby dostosować wysokość obszaru ostatnich sesji",
				today: "Dzisiaj",
				yesterday: "Wczoraj",
				date: "{d}.{m}",
				dateYear: "{d}.{m}.{y}"
			},
			"zh-HK": {
				workspaces: "工作區",
				sessions: "會話",
				recent: "最近會話",
				ungrouped: "未分組",
				newSession: "新會話",
				untitled: "未命名",
				addWorkspace: "新增工作區",
				addWorkspaceMenu: "新增工作區…",
				search: "搜尋會話",
				searchPlaceholder: "搜尋名稱、關鍵字…",
				clearSearch: "清除搜尋",
				searching: "正在搜尋會話記錄…",
				searchUnavailable: "內容搜尋暫時無法使用，僅顯示名稱相符項目。",
				noMatches: "無相符會話",
				noSessions: "暫無會話",
				noWorkspaces: "暫無工作區",
				loading: "正在載入工作區…",
				rename: "重新命名",
				renameWorkspace: "重新命名工作區",
				renameSession: "重新命名會話",
				deleteWorkspace: "刪除工作區",
				deleteDescription: "會將「{name}」從工作區清單中移除。資料夾與會話記錄會保留。",
				fork: "分叉會話",
				archive: "封存會話",
				archiveMode: "封存模式",
				deleteMode: "刪除模式",
				deleteSession: "刪除會話",
				deleteSessionTitle: "刪除會話",
				deleteSessionConfirm: "確定要刪除此會話嗎？刪除後會從清單中移除，此操作無法復原。",
				toggleActionMode: "切換封存/刪除模式",
				actionModeLabel: "會話操作",
				cancel: "取消",
				confirm: "確認",
				retry: "重新選擇",
				folderError: "無法開啟資料夾",
				workspaceName: "工作區名稱",
				sessionName: "會話名稱",
				count: "{n} 個會話",
				now: "剛剛",
				minutes: "{n}分鐘",
				hours: "{n}小時",
				days: "{n}天",
				months: "{n}個月",
				years: "{n}年",
				running: "進行中",
				waiting: "等待互動",
				completed: "已完成",
				collapse: "摺疊",
				expand: "展開",
				resizeRecent: "拖動調整最近會話區域高度",
				today: "今天",
				yesterday: "昨天",
				date: "{m}月{d}日",
				dateYear: "{y}年{m}月{d}日"
			},
			"zh-TW": {
				workspaces: "工作區",
				sessions: "對話",
				recent: "最近對話",
				ungrouped: "未分組",
				newSession: "新對話",
				untitled: "未命名",
				addWorkspace: "新增工作區",
				addWorkspaceMenu: "新增工作區…",
				search: "搜尋對話",
				searchPlaceholder: "搜尋名稱、關鍵字…",
				clearSearch: "清除搜尋",
				searching: "正在搜尋對話紀錄…",
				searchUnavailable: "內容搜尋暫時無法使用，僅顯示名稱相符項目。",
				noMatches: "沒有相符的對話",
				noSessions: "尚無對話",
				noWorkspaces: "尚無工作區",
				loading: "正在載入工作區…",
				rename: "重新命名",
				renameWorkspace: "重新命名工作區",
				renameSession: "重新命名對話",
				deleteWorkspace: "刪除工作區",
				deleteDescription: "會將「{name}」從工作區清單中移除。資料夾與對話紀錄會保留。",
				fork: "分叉對話",
				archive: "封存對話",
				archiveMode: "封存模式",
				deleteMode: "刪除模式",
				deleteSession: "刪除對話",
				deleteSessionTitle: "刪除對話",
				deleteSessionConfirm: "確定要刪除此對話嗎？刪除後會從清單中移除，此操作無法復原。",
				toggleActionMode: "切換封存/刪除模式",
				actionModeLabel: "對話操作",
				cancel: "取消",
				confirm: "確認",
				retry: "重新選擇",
				folderError: "無法開啟資料夾",
				workspaceName: "工作區名稱",
				sessionName: "對話名稱",
				count: "{n} 個對話",
				now: "剛剛",
				minutes: "{n}分鐘",
				hours: "{n}小時",
				days: "{n}天",
				months: "{n}個月",
				years: "{n}年",
				running: "進行中",
				waiting: "等待互動",
				completed: "已完成",
				collapse: "摺疊",
				expand: "展開",
				resizeRecent: "拖曳調整最近會話區域高度",
				today: "今天",
				yesterday: "昨天",
				date: "{m}月{d}日",
				dateYear: "{y}年{m}月{d}日"
			},
			"zh-MO": {
				workspaces: "工作區",
				sessions: "會話",
				recent: "最近會話",
				ungrouped: "未分組",
				newSession: "新會話",
				untitled: "未命名",
				addWorkspace: "新增工作區",
				addWorkspaceMenu: "新增工作區…",
				search: "搜尋會話",
				searchPlaceholder: "搜尋名稱、關鍵字…",
				clearSearch: "清除搜尋",
				searching: "正在搜尋會話記錄…",
				searchUnavailable: "內容搜尋暫時無法使用，僅顯示名稱相符項目。",
				noMatches: "無相符會話",
				noSessions: "暫無會話",
				noWorkspaces: "暫無工作區",
				loading: "正在載入工作區…",
				rename: "重新命名",
				renameWorkspace: "重新命名工作區",
				renameSession: "重新命名會話",
				deleteWorkspace: "刪除工作區",
				deleteDescription: "會將「{name}」從工作區清單中移除。資料夾與會話記錄會保留。",
				fork: "分叉會話",
				archive: "封存會話",
				archiveMode: "封存模式",
				deleteMode: "刪除模式",
				deleteSession: "刪除會話",
				deleteSessionTitle: "刪除會話",
				deleteSessionConfirm: "確定要刪除此會話嗎？刪除後會從清單中移除，此操作無法復原。",
				toggleActionMode: "切換封存/刪除模式",
				actionModeLabel: "會話操作",
				cancel: "取消",
				confirm: "確認",
				retry: "重新選擇",
				folderError: "無法開啟資料夾",
				workspaceName: "工作區名稱",
				sessionName: "會話名稱",
				count: "{n} 個會話",
				now: "剛剛",
				minutes: "{n}分鐘",
				hours: "{n}小時",
				days: "{n}天",
				months: "{n}個月",
				years: "{n}年",
				running: "進行中",
				waiting: "等待互動",
				completed: "已完成",
				collapse: "摺疊",
				expand: "展開",
				resizeRecent: "拖動調整最近會話區域高度",
				today: "今天",
				yesterday: "昨天",
				date: "{m}月{d}日",
				dateYear: "{y}年{m}月{d}日"
			}
		};
		//#endregion
		//#region src/client/locales.ts
		/** Product copy for the replacement workspace browser. */
		const zh = {
			workspaces: "工作区",
			sessions: "会话",
			recent: "最近会话",
			ungrouped: "未分组",
			newSession: "新会话",
			untitled: "未命名",
			addWorkspace: "添加工作区",
			addWorkspaceMenu: "添加工作区…",
			search: "搜索会话",
			searchPlaceholder: "搜索名称、关键词…",
			clearSearch: "清除搜索",
			searching: "正在搜索会话历史…",
			searchUnavailable: "内容搜索暂不可用，仅显示名称匹配。",
			noMatches: "无匹配会话",
			noSessions: "暂无会话",
			noWorkspaces: "暂无工作区",
			loading: "正在加载工作区…",
			rename: "重命名",
			renameWorkspace: "重命名工作区",
			renameSession: "重命名会话",
			deleteWorkspace: "删除工作区",
			deleteDescription: "将把“{name}”从工作区列表中移除。文件夹与会话记录会保留。",
			fork: "分叉会话",
			archive: "归档会话",
			archiveMode: "归档模式",
			deleteMode: "删除模式",
			deleteSession: "删除会话",
			deleteSessionTitle: "删除会话",
			deleteSessionConfirm: "确定要删除此会话吗？删除后将从列表中移除，此操作不可撤销。",
			toggleActionMode: "切换归档/删除模式",
			actionModeLabel: "会话操作",
			cancel: "取消",
			confirm: "确认",
			retry: "重新选择",
			folderError: "无法打开文件夹",
			workspaceName: "工作区名称",
			sessionName: "会话名称",
			count: "{n} 个会话",
			now: "刚刚",
			minutes: "{n}分钟",
			hours: "{n}小时",
			days: "{n}天",
			months: "{n}个月",
			years: "{n}年",
			running: "进行中",
			waiting: "等待交互",
			completed: "已完成",
			collapse: "折叠",
			expand: "展开",
			resizeRecent: "拖动调整最近会话区域高度",
			today: "今天",
			yesterday: "昨天",
			date: "{m}月{d}日",
			dateYear: "{y}年{m}月{d}日",
			pin: "置顶",
			unpin: "取消置顶",
			pinnedGroup: "置顶",
			markUnread: "标记为未读",
			markRead: "标记为已读",
			revealInExplorer: "在资源管理器中打开",
			copyPath: "复制路径",
			copySessionDir: "复制任务路径",
			copyLogPath: "复制日志路径",
			copySessionId: "复制会话 ID",
			createFailed: "无法新建会话",
			dismiss: "关闭"
		};
		const en = {
			workspaces: "Workspaces",
			sessions: "Sessions",
			recent: "Recent Sessions",
			ungrouped: "Ungrouped",
			newSession: "New Session",
			untitled: "Untitled",
			addWorkspace: "Add workspace",
			addWorkspaceMenu: "Add workspace…",
			search: "Search sessions",
			searchPlaceholder: "Search name, keywords...",
			clearSearch: "Clear search",
			searching: "Searching session history…",
			searchUnavailable: "Content search is unavailable. Showing name matches.",
			noMatches: "No matching sessions",
			noSessions: "No sessions yet",
			noWorkspaces: "No workspaces yet",
			loading: "Loading workspaces…",
			rename: "Rename",
			renameWorkspace: "Rename workspace",
			renameSession: "Rename session",
			deleteWorkspace: "Delete workspace",
			deleteDescription: "This removes “{name}” from the workspace list. The folder and session logs remain.",
			fork: "Fork session",
			archive: "Archive session",
			archiveMode: "Archive mode",
			deleteMode: "Delete mode",
			deleteSession: "Delete session",
			deleteSessionTitle: "Delete session",
			deleteSessionConfirm: "Are you sure you want to delete this session? It will be removed from the list. This cannot be undone.",
			toggleActionMode: "Toggle archive/delete mode",
			actionModeLabel: "Session action",
			cancel: "Cancel",
			confirm: "Confirm",
			retry: "Choose again",
			folderError: "Couldn’t open folder",
			workspaceName: "Workspace name",
			sessionName: "Session name",
			count: "{n} sessions",
			now: "now",
			minutes: "{n}min",
			hours: "{n}h",
			days: "{n}d",
			months: "{n}mo",
			years: "{n}y",
			running: "Running",
			waiting: "Waiting for interaction",
			completed: "Completed",
			collapse: "Collapse",
			expand: "Expand",
			resizeRecent: "Drag to resize the recent sessions area",
			today: "Today",
			yesterday: "Yesterday",
			date: "{m}/{d}",
			dateYear: "{m}/{d}/{y}",
			pin: "Pin",
			unpin: "Unpin",
			pinnedGroup: "Pinned",
			markUnread: "Mark as unread",
			markRead: "Mark as read",
			revealInExplorer: "Reveal in file manager",
			copyPath: "Copy path",
			copySessionDir: "Copy task path",
			copyLogPath: "Copy log path",
			copySessionId: "Copy session ID",
			createFailed: "Couldn’t start a session",
			dismiss: "Dismiss"
		};
		const NS = "ya-workspace-sidebar";
		//#endregion
		//#region src/client/navigation.ts
		/**
		* Stand-in for the `uiWorkspace` navigation service owned by the official
		* ui-workspace client entry, which this bundle's patch disables.
		*
		* Since DSH v0.1.2-alpha.1 the ui-sidebar, ui-conversation, ui-agent-preset,
		* and the composed directory-picker client entries all inject `uiWorkspace`;
		* without a provider their fibers park forever and the whole WebUI boot
		* deadlocks. This port carries the semantics that moved here from the
		* pre-split client runtime: reuse-or-create Workspace connection, the
		* explicit/current/recent New Session fallback, archived-current clearing,
		* boot auto-selection, and the directory-picking wire calls.
		*
		* dsh 0.1.7-rc.1 moved the Session selection out of the Session Controller
		* (`SessionListState.current` / `ISessions.open` / `ISessions.clear` are gone)
		* into this service: a retained `mainReference` plus a persisted selection
		* store (`dsh.sessions.current`). This port mirrors the shipped
		* `UiWorkspaceService` selection mechanics.
		*
		* dsh 0.2.1-alpha.5 widened the service face: `startSession`/`connectWorkspace`/
		* `openWorkspace` accept `StartSessionOptions` (an Agent preset plus draft
		* initialization content — ui-agent-preset launches presets through
		* `startSession(undefined, { agentPreset })`), `forkSession` forwards
		* `allowMigration`, plain `startSession()` mints a fresh Session instead of
		* reusing a mounted blank, connections coalesce per (Workspace, preset), a
		* saved blank reopens under the preset its log recorded, and an empty profile
		* bootstraps the default Workspace before auto-selection.
		*/
		/** The `SessionCreateError.code` of a creation failure, by stable code (never instanceof). */
		function createErrorCodeOf(error) {
			return error instanceof Error && error.name === "SessionCreateError" ? error.rpcError?.code : void 0;
		}
		/** Persisted selection store (the official `dsh.sessions.current` key). */
		var SelectionStore = class {
			key;
			listeners = /* @__PURE__ */ new Set();
			value;
			constructor(key = "dsh.sessions.current") {
				this.key = key;
				this.value = this.read();
			}
			getSnapshot = () => this.value;
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			set = (value) => {
				this.value = value;
				try {
					globalThis.localStorage?.setItem(this.key, JSON.stringify(value));
				} catch {}
				for (const listener of [...this.listeners]) listener();
			};
			read() {
				try {
					const raw = globalThis.localStorage?.getItem(this.key);
					return raw === null || raw === void 0 ? {} : JSON.parse(raw);
				} catch {
					return {};
				}
			}
		};
		/**
		* A New Session request that never settled stops blocking later ones after
		* this window; the abandoned attempt still lands in the list if it answers.
		*/
		const CONNECT_STALE_MS = 2e4;
		/** Implements Workspace navigation and directory UI operations. */
		var YaWorkspaceNavigation = class extends _deepseek_ai_cordis.Service {
			directoryPicker;
			workspaces;
			sessions;
			/** The latest in-flight connection per Workspace; a request joins it only when both name the same preset. */
			connecting = /* @__PURE__ */ new Map();
			lifetime = new AbortController();
			selection = new SelectionStore();
			/** Last New Session request the Host refused, shown by the sidebar. */
			startFailure;
			failureListeners = /* @__PURE__ */ new Set();
			mainReference;
			/**
			* @param ctx - Client root Context.
			* @param directoryPicker - the directory-picking Remote namespace.
			* @param workspaces - pure Workspace Controller.
			* @param sessions - pure Session Controller.
			*/
			constructor(ctx, directoryPicker, workspaces, sessions) {
				super(ctx, "uiWorkspace");
				this.directoryPicker = directoryPicker;
				this.workspaces = workspaces;
				this.sessions = sessions;
				ctx.effect(() => this.watchNavigation(), "ya-workspace-sidebar: Workspace navigation policy");
			}
			/** The Session currently shown in the main view, or undefined. */
			get currentSessionId() {
				return this.mainReference?.sessionId;
			}
			/** Observe the current selection (the sidebar's blank-row filter and highlight). */
			subscribeSelection(listener) {
				return this.selection.subscribe(listener);
			}
			/** @returns the last refused New Session request's message, or undefined. */
			getStartFailure() {
				return this.startFailure;
			}
			/** Observe refusals of New Session requests (the sidebar notice). */
			subscribeStartFailure(listener) {
				this.failureListeners.add(listener);
				return () => {
					this.failureListeners.delete(listener);
				};
			}
			/** Clear the notice once the sidebar showed it. */
			dismissStartFailure() {
				if (this.startFailure === void 0) return;
				this.startFailure = void 0;
				for (const listener of [...this.failureListeners]) listener();
			}
			/**
			* Publish a refused New Session request. Without this the only trace is a
			* console warning, so a click that cannot create anything looks dead.
			* @param reason - the Host, transport, or navigation error.
			*/
			reportStartFailure(reason) {
				const message = reason instanceof Error ? reason.message : String(reason);
				this.startFailure = message.trim() === "" ? "unknown error" : message;
				for (const listener of [...this.failureListeners]) listener();
			}
			connectWorkspace(workspaceId, options = {}) {
				return this.connectBlank(workspaceId, options);
			}
			/**
			* @param reuse - preset for the reused or created blank; absent creates a fresh Session.
			*/
			async connectBlank(workspaceId, reuse) {
				const workspace = this.workspaces.list.getSnapshot().items.find((item) => item.workspaceId === workspaceId);
				if (workspace === void 0) throw new Error(`ya-workspace-sidebar: unknown workspace "${workspaceId}"`);
				const inflight = this.connecting.get(workspaceId);
				if (inflight !== void 0 && inflight.agentPreset === reuse.agentPreset) {
					if (Date.now() - inflight.startedAt < CONNECT_STALE_MS) return inflight.attempt;
					if (this.connecting.get(workspaceId) === inflight) this.connecting.delete(workspaceId);
				}
				const attempt = this.createInWorkspace(workspace, reuse).finally(() => {
					if (this.connecting.get(workspaceId)?.attempt === attempt) this.connecting.delete(workspaceId);
				});
				this.connecting.set(workspaceId, {
					agentPreset: reuse.agentPreset,
					startedAt: Date.now(),
					attempt
				});
				return attempt;
			}
			createInWorkspace(workspace, options) {
				const archived = this.workspaces.list.getSnapshot().archivedSessionIds;
				const sessions = this.sessions.list.getSnapshot();
				const blank = sessions.ids.find((id) => {
					const summary = sessions.byId[id];
					if (summary === void 0 || !summary.blank || summary.cwd !== workspace.path) return false;
					if (!workspace.sessionIds.includes(id) || archived.includes(id)) return false;
					if (options.agentPreset === void 0) return true;
					const listed = summary.projectionValues?.agentPreset;
					return typeof listed !== "string" || listed === options.agentPreset;
				});
				return this.createNamed({
					workspaceId: workspace.workspaceId,
					...blank === void 0 ? {} : { sessionId: blank },
					...options.agentPreset === void 0 ? {} : { agentPreset: options.agentPreset }
				});
			}
			/**
			* Create through the Host. A named blank the Host declined may still read as
			* blank from stale cached list metadata, which hides it from the Session tree;
			* its projections are reloaded so the row reflects its log.
			*/
			async createNamed(request) {
				const sessionId = await this.sessions.create(request);
				const named = request.sessionId;
				if (named !== void 0 && named !== sessionId) this.sessions.refreshProjections(named).catch((reason) => {
					console.warn("ya-workspace-sidebar: declined blank Session projection reload failed:", reason);
				});
				return sessionId;
			}
			/**
			* Reopen a saved blank Session under the preset its log recorded, or under
			* the Host default once that preset no longer activates. Listed values are
			* cached hints that can lag the log after an unclean Host exit, so the
			* Session's projections are reloaded before the preset is read.
			*/
			async restoreBlank(workspaceId, sessionId) {
				await this.sessions.refreshProjections(sessionId);
				const recorded = this.sessions.list.getSnapshot().byId[sessionId]?.projectionValues?.agentPreset;
				const request = {
					workspaceId,
					sessionId
				};
				if (typeof recorded !== "string") return this.createNamed(request);
				try {
					return await this.createNamed({
						...request,
						agentPreset: recorded
					});
				} catch (error) {
					const code = createErrorCodeOf(error);
					if (code !== "agent-preset/not-found" && code !== "agent-preset/invalid") throw error;
					return this.createNamed(request);
				}
			}
			openSession(target) {
				this.replaceMain(target, this.lifetime.signal, "reveal");
			}
			openWorkspace(workspaceId, beforeOpen, options = {}) {
				return this.openWorkspaceSession(workspaceId, beforeOpen, options);
			}
			/**
			* Required by dsh 0.4.0-alpha.1 `UiWorkspace`: the official ui-workspace
			* Edit workspace dialog is disabled by this bundle, and workspace renaming
			* stays inline inside `WorkspaceSidebar`.
			*/
			editProject(_workspaceId) {}
			async openWorkspaceSession(workspaceId, beforeOpen, reuse) {
				const navigation = AbortSignal.any([this.ctx.layout.beginNavigation(), this.lifetime.signal]);
				let sessionId;
				try {
					sessionId = await this.connectBlank(workspaceId, reuse);
				} catch (error) {
					if (!navigation.aborted) console.warn("ya-workspace-sidebar: workspace open failed:", error);
					throw error;
				}
				if (navigation.aborted) return;
				this.replaceMain(sessionId, navigation, "reveal", beforeOpen);
			}
			async forkSession(sessionId, onCreated, options) {
				return this.sessions.fork({
					sessionId,
					increaseTitle: true,
					...onCreated === void 0 ? {} : { onCreated },
					...options?.allowMigration === void 0 ? {} : { allowMigration: options.allowMigration }
				});
			}
			startSession(workspaceId, options) {
				const { agentPreset, ...draft } = options ?? {};
				const draftOptions = options === void 0 ? void 0 : draft;
				const initializeDraft = draftOptions !== void 0 && (draftOptions.prompt !== void 0 || (draftOptions.whenDraftExists ?? (draftOptions.clearPreviousDraft === true ? "replace" : "keep")) === "replace");
				const workspaces = this.workspaces.list.getSnapshot();
				const sessions = this.sessions.list.getSnapshot();
				const current = this.mainReference?.sessionId;
				const currentWorkspaceId = current === void 0 ? void 0 : workspaces.items.find((item) => item.sessionIds.includes(current))?.workspaceId;
				const recent = workspaces.phase === "ready" && sessions.phase === "ready" ? recentWorkspace(workspaces.items, sessions.byId) : void 0;
				const target = workspaceId ?? currentWorkspaceId ?? recent;
				if (target === void 0) {
					if (initializeDraft) {
						console.warn("ya-workspace-sidebar: draft initialization requires a workspace");
						return;
					}
					this.clearMain();
					return;
				}
				this.openWorkspace(target, initializeDraft ? (id) => {
					const binding = this.sessions.binding(id);
					if (binding === void 0) this.draftPreparationFailed();
					this.prepareDraft(binding, draftOptions);
				} : void 0, agentPreset === void 0 ? {} : { agentPreset }).catch((reason) => {
					console.warn("ya-workspace-sidebar: new session failed:", reason);
					this.reportStartFailure(reason);
				});
			}
			prepareDraft(binding, options) {
				const conversation = this.ctx.get("conversation");
				if (conversation === void 0) this.draftPreparationFailed();
				if (conversation.input.requestDraftInitialization(binding, options) === "blocked") this.draftPreparationFailed();
			}
			draftPreparationFailed() {
				throw new Error("ya-workspace-sidebar: draft initialization failed");
			}
			async archiveSession(sessionId, options = {}) {
				await this.workspaces.archiveSession(sessionId, options);
				if (this.mainReference?.sessionId === sessionId) this.clearMain();
			}
			async unarchiveSession(sessionId) {
				await this.workspaces.unarchiveSession(sessionId);
			}
			/** Archive every unarchived Session of one Workspace (dsh 0.3.0 UiWorkspace member). */
			async archiveAllSessions(workspaceId) {
				const archived = await this.workspaces.archiveAllSessions(workspaceId);
				const current = this.mainReference?.sessionId;
				if (current !== void 0 && archived.includes(current)) this.clearMain();
				return archived;
			}
			async pinSession(sessionId) {
				await this.workspaces.pinSession(sessionId);
			}
			async unpinSession(sessionId) {
				await this.workspaces.unpinSession(sessionId);
			}
			async pickDirectory() {
				const result = await this.directoryPicker.pick();
				if (!result.ok) throw new Error(`directory picker failed: ${result.error.message}`);
				return result.value;
			}
			async listDirectory(path, signal) {
				const result = await this.directoryPicker.list(path, signal);
				if (!result.ok) throw new Error(`directory browse failed: ${result.error.code}: ${result.error.message}`);
				return result.value;
			}
			/**
			* 0.2.2: forward the Workspace access guard to the remoteAccess service,
			* exactly as the shipped ui-workspace controller does.
			*/
			whenAccess(workspaceId, action, callback) {
				const access = this.ctx.get("remoteAccess");
				if (access === void 0) throw new Error("ya-workspace-sidebar: whenAccess requires the remoteAccess service");
				return access.whenResourceAccess("workspace", workspaceId, action, callback);
			}
			async createDirectory(path, name) {
				const result = await this.directoryPicker.createDirectory(path, name);
				if (!result.ok) throw new Error(`directory browse failed: ${result.error.code}: ${result.error.message}`);
				return result.value;
			}
			watchNavigation() {
				let initial = "waiting";
				const reconcile = () => {
					if (this.lifetime.signal.aborted) return;
					if (this.clearArchivedCurrent()) return;
					if (initial !== "waiting") return;
					const workspaces = this.workspaces.list.getSnapshot();
					const sessions = this.sessions.list.getSnapshot();
					if (workspaces.phase !== "ready" || sessions.phase !== "ready") return;
					if (this.mainReference !== void 0) {
						initial = "done";
						return;
					}
					initial = "connecting";
					this.restoreSelection(workspaces, sessions).then(() => {
						initial = "done";
					}, (reason) => {
						if (this.lifetime.signal.aborted) return;
						initial = "waiting";
						console.warn("ya-workspace-sidebar: initial Session restoration failed:", reason);
					});
				};
				const disposeWorkspaces = this.workspaces.list.subscribe(reconcile);
				const disposeSessions = this.sessions.list.subscribe(reconcile);
				reconcile();
				return () => {
					this.lifetime.abort();
					disposeSessions();
					disposeWorkspaces();
				};
			}
			async restoreSelection(workspaces, sessions) {
				const saved = this.selection.getSnapshot();
				if (saved.subagentAddress !== void 0) {
					this.replaceMain(saved.subagentAddress, this.lifetime.signal, "preserve");
					return;
				}
				const summary = saved.sessionId === void 0 ? void 0 : sessions.byId[saved.sessionId];
				const workspace = summary === void 0 ? void 0 : workspaces.items.find((item) => item.sessionIds.includes(summary.id));
				if (summary !== void 0 && (!summary.blank || workspace === void 0)) {
					this.replaceMain(summary.id, this.lifetime.signal, "preserve");
					return;
				}
				const navigation = AbortSignal.any([this.ctx.layout.beginNavigation(), this.lifetime.signal]);
				let sessionId;
				if (summary !== void 0 && workspace !== void 0 && summary.cwd === workspace.path && !workspaces.archivedSessionIds.includes(summary.id)) sessionId = await this.restoreBlank(workspace.workspaceId, summary.id);
				let target = workspace?.workspaceId ?? recentWorkspace(workspaces.items, sessions.byId);
				if (target === void 0 && workspaces.items.length === 0 && sessions.ids.length === 0) {
					const prepared = await this.initializeDefaultWorkspace(navigation);
					if (navigation.aborted) return;
					target = prepared?.workspaceId;
				}
				if (sessionId === void 0 && target !== void 0) sessionId = await this.connectWorkspace(target);
				if (sessionId !== void 0 && !navigation.aborted) this.replaceMain(sessionId, navigation, "preserve");
			}
			async initializeDefaultWorkspace(signal) {
				try {
					return await this.workspaces.initializeDefault(signal);
				} catch (reason) {
					if (!signal.aborted) console.warn("ya-workspace-sidebar: default Workspace preparation failed:", reason);
					return;
				}
			}
			/** @returns true when an archived current selection was cleared. */
			clearArchivedCurrent() {
				const current = this.mainReference?.sessionId;
				if (current === void 0 || !this.workspaces.list.getSnapshot().archivedSessionIds.includes(current)) return false;
				this.clearMain();
				return true;
			}
			clearMain() {
				const previous = this.mainReference;
				this.mainReference = void 0;
				this.selection.set({});
				previous?.release();
				this.ctx.layout.selectPanel(null);
			}
			replaceMain(target, signal, panel, beforeOpen) {
				signal.throwIfAborted();
				const reference = this.sessions.retain(target, {
					source: "mainView",
					facets: { conversation: true }
				});
				try {
					signal.throwIfAborted();
					beforeOpen?.(reference.sessionId);
					if (signal.aborted) {
						reference.release();
						return;
					}
					const subagentAddress = typeof target === "string" ? this.sessions.subagentAddress(reference.sessionId) : target;
					this.selection.set({
						sessionId: reference.sessionId,
						...subagentAddress === void 0 ? {} : { subagentAddress }
					});
				} catch (error) {
					reference.release();
					throw error;
				}
				const previous = this.mainReference;
				this.mainReference = reference;
				previous?.release();
				if (panel === "reveal") this.ctx.layout.selectPanel(null);
			}
		};
		/** Stable tie-breaking follows Host Workspace order. */
		function recentWorkspace(workspaces, sessions) {
			let selected;
			let selectedTime = Number.NEGATIVE_INFINITY;
			for (const workspace of workspaces) {
				let latest = Number.NEGATIVE_INFINITY;
				for (const sessionId of workspace.sessionIds) {
					const session = sessions[sessionId];
					if (session !== void 0) latest = Math.max(latest, session.updatedAt);
				}
				if (latest === Number.NEGATIVE_INFINITY) latest = Date.parse(workspace.createdAt);
				if (selected === void 0 || latest > selectedTime) {
					selected = workspace.workspaceId;
					selectedTime = latest;
				}
			}
			return selected;
		}
		//#endregion
		//#region src/client/styles.ts
		/** One scoped stylesheet injected for the lifetime of the client activation. */
		const CSS = `
[data-ya-workspace-sidebar] { flex:1; min-height:0; display:flex; flex-direction:column; box-sizing:border-box; padding-right:var(--dsh-sidebar-inline-padding); color:var(--dsw-alias-label-primary); }
[data-ya-workspace-sidebar].ya-rail { padding-right:0; }
.ya-section-header { flex:none; height:36px; display:flex; align-items:center; justify-content:flex-end; gap:4px; padding-left:12px; margin-bottom:4px; box-sizing:border-box; color:var(--dsw-alias-label-tertiary); }
.ya-section-title { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px; }
.ya-icon-button { flex:none; width:28px; height:28px; border:0; border-radius:50%; padding:0; display:inline-flex; align-items:center; justify-content:center; color:var(--dsw-alias-label-secondary); background:transparent; cursor:pointer; }
.ya-icon-button:hover { background:var(--dsw-alias-interactive-bg-hover); }
.ya-search { flex:none; height:38px; margin:0 2px 10px; padding:0 14px; display:flex; align-items:center; gap:8px; box-sizing:border-box; border:1px solid var(--dsw-alias-border-l2); border-radius:24px; background:var(--dsw-static-neutral-bluish-75); color:var(--dsw-alias-label-caption); }
body[data-ds-dark-theme] .ya-search { background:var(--dsw-static-neutral-bluish-900); }
.ya-search-input { flex:1; min-width:0; border:0; outline:0; background:transparent; color:var(--dsw-alias-label-primary); font:inherit; font-size:14px; }
.ya-search-input::placeholder { color:var(--dsw-alias-label-tertiary); }
.ya-search-icon { flex:none; display:inline-flex; border:0; padding:0; color:inherit; background:transparent; }
.ya-body { flex:1; min-height:0; display:flex; flex-direction:column; overflow:hidden; margin-right:calc(-1 * var(--dsh-sidebar-inline-padding)); padding-right:var(--dsh-sidebar-inline-padding); }
.ya-recent { flex:none; }
.ya-recent-list-wrap { display:grid; grid-template-rows:1fr; transition:grid-template-rows 220ms ease-out; }
.ya-recent-collapsed .ya-recent-list-wrap { grid-template-rows:0fr; }
.ya-recent-list { position:relative; overflow-y:auto; overscroll-behavior:contain; min-height:0; max-height:min(280px, 40vh); }
.ya-virtual-canvas { position:relative; width:100%; }
.ya-virtual-slot { position:absolute; left:0; right:0; height:35px; box-sizing:border-box; padding:1px 0; display:flex; flex-direction:column; justify-content:center; }
.ya-virtual-slot .ya-row { margin:0; min-height:33px; }
.ya-recent-resizer { position:relative; flex:none; height:9px; margin:1px 0 3px; display:flex; align-items:center; justify-content:center; border-radius:5px; cursor:row-resize; touch-action:none; }
.ya-recent-resizer::before { content:''; position:absolute; left:8px; right:8px; top:50%; height:1px; transform:translateY(-0.5px); background:var(--dsw-alias-border-l2); }
.ya-recent-resizer::after { content:''; width:26px; height:3px; border-radius:2px; background:var(--dsw-alias-border-l2); transition:background 120ms ease-out; }
.ya-recent-resizer:hover::after, .ya-recent-resizer:focus-visible::after, .ya-recent-resizer.ya-resizing::after { background:var(--dsw-alias-label-tertiary); }
.ya-recent-resizer.ya-resizing::before { background:var(--dsw-alias-interactive-bg-selected); }
.ya-block-label { height:26px; display:flex; align-items:center; gap:2px; padding:0 8px; color:var(--dsw-alias-label-tertiary); font-size:12px; font-weight:600; letter-spacing:.02em; text-transform:uppercase; }
.ya-block-label-toggle { flex:none; width:20px; height:20px; margin-left:auto; border:0; border-radius:6px; padding:0; display:inline-flex; align-items:center; justify-content:center; background:transparent; color:var(--dsw-alias-label-tertiary); cursor:pointer; transition:transform 180ms ease-out; }
.ya-block-label-toggle:hover { background:var(--dsw-alias-interactive-bg-hover); color:var(--dsw-alias-label-secondary); }
.ya-block-label-toggle.ya-collapsed { transform:rotate(-90deg); }
.ya-date-group-label { height:26px; display:flex; align-items:center; padding:0 8px; color:var(--dsw-alias-label-tertiary); font-size:12px; font-weight:600; letter-spacing:.02em; }
.ya-breadcrumb { flex:none; height:34px; display:flex; align-items:center; gap:2px; padding:0 6px; color:var(--dsw-alias-label-tertiary); font-size:13px; }
.ya-crumb { border:0; padding:4px 3px; border-radius:6px; background:transparent; color:inherit; font:inherit; cursor:default; min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
button.ya-crumb:hover { background:var(--dsw-alias-interactive-bg-hover); color:var(--dsw-alias-label-primary); cursor:pointer; }
.ya-scroll { flex:1; min-height:0; overflow-y:auto; padding-bottom:12px; }
.ya-row { position:relative; min-height:34px; display:flex; align-items:center; gap:6px; margin:1px 0; padding:0 7px; border-radius:9px; box-sizing:border-box; color:var(--dsw-alias-label-primary); cursor:pointer; user-select:none; }
.ya-row:hover, .ya-row.ya-menu-open { background:var(--dsw-alias-interactive-bg-hover); }
.ya-row.ya-selected { background:var(--dsw-alias-interactive-bg-selected); }
.ya-workspace-row { min-height:40px; }
.ya-row-main { flex:1; min-width:0; display:flex; flex-direction:column; justify-content:center; }
.ya-row-line { display:flex; align-items:center; min-width:0; gap:6px; }
.ya-row-title { flex:1; min-width:0; overflow:hidden; white-space:nowrap; font-size:13px; line-height:18px; -webkit-mask-image:linear-gradient(to right,#000 calc(100% - 24px),transparent 100%); mask-image:linear-gradient(to right,#000 calc(100% - 24px),transparent 100%); }
.ya-row-meta { flex:none; color:var(--dsw-alias-label-tertiary); font-size:11px; white-space:nowrap; }
.ya-workspace-path { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--dsw-alias-label-tertiary); font-size:11px; line-height:15px; }
.ya-row-actions { flex:none; display:flex; align-items:center; gap:2px; opacity:0; pointer-events:none; transition:opacity 120ms ease-out; }
.ya-row:hover .ya-row-actions, .ya-menu-open .ya-row-actions { opacity:1; pointer-events:auto; }
.ya-status-slot { flex:none; width:16px; height:16px; display:inline-flex; align-items:center; justify-content:center; color:var(--dsw-alias-label-tertiary); }
.ya-recent .ya-row { min-height:31px; }
.ya-search-workspace { color:var(--dsw-alias-label-tertiary); font-size:11px; line-height:15px; overflow:hidden; white-space:nowrap; -webkit-mask-image:linear-gradient(to right,#000 calc(100% - 24px),transparent 100%); mask-image:linear-gradient(to right,#000 calc(100% - 24px),transparent 100%); }
.ya-empty, .ya-status { padding:18px 10px; color:var(--dsw-alias-label-tertiary); text-align:center; font-size:13px; }
.ya-warning { color:var(--dsw-alias-status-warning); }
.ya-rename-input { width:100%; height:38px; box-sizing:border-box; border:1px solid var(--dsw-alias-border-l2); border-radius:9px; padding:0 11px; background:transparent; color:var(--dsw-alias-label-primary); outline:none; }
.ya-error { margin-top:8px; color:var(--dsw-alias-status-error); font-size:12px; }
.ya-rail .ya-section-header { padding-left:0; margin-bottom:12px; }
.ya-rail .ya-icon-button, .ya-rail .ya-search { width:36px; height:36px; padding:0; margin:0 0 12px; border-color:transparent; background:transparent; }
.ya-rail .ya-search { justify-content:center; }
.ya-rail .ya-search-icon { cursor:pointer; color:var(--dsw-alias-label-primary); }
.ya-picker-error { color:var(--dsw-alias-status-error); white-space:pre-wrap; }
.ya-action-mode-toggle.ya-action-mode-delete { color:var(--dsw-alias-state-error-primary); }
.ya-action-mode-toggle.ya-action-mode-delete:hover { background:var(--dsw-alias-interactive-bg-hover-danger); }
@keyframes ya-slide-in-forward { from { opacity:0; transform:translateX(10px); } to { opacity:1; transform:translateX(0); } }
@keyframes ya-slide-in-backward { from { opacity:0; transform:translateX(-10px); } to { opacity:1; transform:translateX(0); } }
.ya-level-enter-forward { animation:ya-slide-in-forward 180ms ease-out; }
.ya-level-enter-backward { animation:ya-slide-in-backward 180ms ease-out; }
.ya-unread-dot { position:relative; flex:none; width:10px; height:10px; }
.ya-unread-dot::before { content:''; position:absolute; inset:0; border-radius:50%; background:var(--dsw-static-deepseek-450); opacity:.1; }
.ya-unread-dot::after { content:''; position:absolute; inset:20%; border-radius:50%; background:var(--dsw-static-deepseek-450); }
.ya-row.ya-unread .ya-row-title { font-weight:600; }
.ya-pin-mark { flex:none; display:inline-flex; color:var(--dsw-alias-label-tertiary); }
.ya-row.ya-pinned .ya-pin-mark { color:var(--dsw-alias-label-secondary); }
.ya-start-failure { flex:none; display:flex; align-items:center; gap:6px; margin:0 2px 8px; padding:6px 6px 6px 10px; box-sizing:border-box; border:1px solid var(--dsw-alias-border-danger, var(--dsw-alias-border-l2)); border-radius:10px; background:var(--dsw-alias-bg-danger, transparent); color:var(--dsw-alias-label-primary); font-size:12px; line-height:1.4; }
.ya-start-failure-text { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ya-start-failure-title { margin-right:6px; color:var(--dsw-alias-label-danger, var(--dsw-alias-label-secondary)); }
`;
		/** Install the stylesheet and return its disposer. */
		function installStyles() {
			const style = document.createElement("style");
			style.setAttribute("data-ya-workspace-sidebar-style", "");
			style.textContent = CSS;
			document.head.appendChild(style);
			return () => {
				style.remove();
			};
		}
		//#endregion
		//#region src/client/WorkspacePicker.tsx
		const ADD = "::ya-add-workspace";
		/** Render the workspace target menu and directory picking conversation. */
		function WorkspacePickFlow({ t, open, anchorRef, useWorkspaces, createWorkspace, useDirectoryFlow, renderDirectoryFlow, onPick, onClose, addOnly = false, side = "bottom", selectedId }) {
			const snapshot = useWorkspaces((state) => state);
			const flowAvailable = useDirectoryFlow((value) => value);
			const [flowOpen, setFlowOpen] = (0, react.useState)(false);
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				if (flowOpen && !flowAvailable) setFlowOpen(false);
			}, [flowAvailable, flowOpen]);
			const openFlow = (0, react.useCallback)(() => {
				onClose();
				setError(null);
				setFlowOpen(true);
			}, [onClose]);
			const addEntries = flowAvailable ? [{
				id: ADD,
				label: t("addWorkspaceMenu"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconPlusOutlineRegular, { size: 16 }),
				disabled: flowOpen || busy
			}] : [];
			const pinnedAdd = !addOnly && snapshot.items.length > 0;
			const items = pinnedAdd ? snapshot.items.map((workspace) => ({
				id: workspace.workspaceId,
				label: workspace.title,
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconFolderCloseRegular, { size: 16 }),
				disabled: flowOpen || busy
			})) : addEntries;
			const settled = addOnly || snapshot.phase === "ready";
			const onlyAdd = !pinnedAdd && settled && addEntries.length === 1;
			(0, react.useEffect)(() => {
				if (open && onlyAdd && !flowOpen && !busy) openFlow();
			}, [
				busy,
				flowOpen,
				onlyAdd,
				open,
				openFlow
			]);
			const owner = {
				open: flowOpen,
				busy,
				onPicked: (path) => {
					setBusy(true);
					createWorkspace({ path }).then((workspace) => {
						setFlowOpen(false);
						onPick(workspace.workspaceId);
					}).catch((reason) => {
						setFlowOpen(false);
						setError(reason instanceof Error ? reason.message : String(reason));
					}).finally(() => {
						setBusy(false);
					});
				},
				onCancel: () => {
					setFlowOpen(false);
				},
				onError: (message) => {
					setFlowOpen(false);
					setError(message);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
					open: open && !onlyAdd && items.length > 0,
					anchor: null,
					items,
					...pinnedAdd ? { footer: addEntries } : {},
					selectedId,
					onSelect: (id) => {
						if (id === ADD) openFlow();
						else onPick(id);
					},
					onClose,
					side,
					portal: true,
					...anchorRef === void 0 ? {} : { anchorRef }
				}),
				open && !onlyAdd && snapshot.phase === "pending" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ya-status",
					children: t("loading")
				}),
				renderDirectoryFlow(owner),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
					open: error !== null,
					onClose: () => {
						setError(null);
					},
					closeLabel: t("cancel"),
					title: t("folderError"),
					footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "outline",
						onClick: () => {
							setError(null);
						},
						children: t("cancel")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "primary",
						disabled: !flowAvailable,
						onClick: openFlow,
						children: t("retry")
					})] }),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ya-picker-error",
						role: "alert",
						children: error
					})
				})
			] });
		}
		/** Fill the conversation hero's workspace picker seat. */
		function WorkspacePicker({ open, anchorRef, useWorkspaces, selectedId, onPick, onClose, createWorkspace, useDirectoryFlow, renderSlot, t }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkspacePickFlow, {
				t,
				open,
				anchorRef,
				useWorkspaces,
				selectedId,
				onPick,
				onClose,
				createWorkspace,
				useDirectoryFlow,
				renderDirectoryFlow: (owner) => renderSlot("conversation.hero.workspace.directoryFlow", owner)
			});
		}
		//#endregion
		//#region src/client/model.ts
		/** Resolve the visible status-dot kind for one session, if any. */
		function pendingKindOf(pending, id) {
			const kind = pending.get(id)?.pendingInteraction?.kind;
			return kind === "approval" || kind === "plan-review" || kind === "question" ? kind : void 0;
		}
		/** Navigation key for sessions not accounted to a real workspace. */
		const UNGROUPED = "__ya_ungrouped__";
		function visible(summary, current, archived) {
			return summary.origin !== "subagent" && !archived.has(summary.id) && (!summary.blank || summary.id === current);
		}
		function rowOf(summary, workspaceKey, workspaceTitle, pending) {
			const pendingInteraction = pendingKindOf(pending, summary.id);
			return {
				id: summary.id,
				title: summary.blank ? "" : summary.title?.trim() ?? "",
				blank: summary.blank,
				running: summary.running,
				...pendingInteraction === void 0 ? {} : { pendingInteraction },
				completed: pending.get(summary.id)?.completionUnread === true,
				updatedAt: summary.updatedAt,
				workspaceKey,
				workspaceTitle,
				...summary.cwd !== void 0 ? { cwd: summary.cwd } : {}
			};
		}
		function ownerIndex(workspaces) {
			const result = /* @__PURE__ */ new Map();
			for (const workspace of workspaces) for (const sessionId of workspace.sessionIds) result.set(sessionId, workspace);
			return result;
		}
		/** Resolve the first/second-level destination for one session. */
		function workspaceKeyForSession(sessionId, workspaces) {
			if (sessionId === void 0) return null;
			return ownerIndex(workspaces).get(sessionId)?.workspaceId ?? "__ya_ungrouped__";
		}
		/** Derive global recent sessions, newest first. */
		function deriveRecent(list, workspaces, archivedSessionIds, pending, limit = 5) {
			const archived = new Set(archivedSessionIds);
			const owners = ownerIndex(workspaces);
			return list.ids.map((id) => list.byId[id]).filter((summary) => summary !== void 0 && visible(summary, list.current, archived)).sort((a, b) => b.updatedAt - a.updatedAt || String(a.id).localeCompare(String(b.id))).slice(0, limit).map((summary) => {
				const workspace = owners.get(summary.id);
				return rowOf(summary, workspace?.workspaceId ?? "__ya_ungrouped__", workspace?.title ?? "Ungrouped", pending);
			});
		}
		/** Lift pinned rows (in pinned order) to the front; the rest keep their order. */
		function applyPinned(rows, pinnedOrder) {
			if (pinnedOrder.length === 0) return [...rows];
			const byId = new Map(rows.map((row) => [row.id, row]));
			const pinned = [];
			for (const id of pinnedOrder) {
				const row = byId.get(id);
				if (row === void 0) continue;
				byId.delete(id);
				pinned.push(row);
			}
			return [...pinned, ...byId.values()];
		}
		/** Split date-grouped rows into a leading pinned list (pinned order) and the remaining groups (emptied groups dropped). */
		function extractPinnedGroups(groups, pinnedOrder) {
			if (pinnedOrder.length === 0) return {
				pinned: [],
				groups: groups.map((group) => ({
					...group,
					rows: [...group.rows]
				}))
			};
			const pinnedSet = new Set(pinnedOrder);
			const pinnedRows = /* @__PURE__ */ new Map();
			const remaining = [];
			for (const group of groups) {
				const kept = group.rows.filter((row) => {
					if (!pinnedSet.has(row.id)) return true;
					pinnedRows.set(row.id, row);
					return false;
				});
				if (kept.length > 0) remaining.push({
					...group,
					rows: kept
				});
			}
			return {
				pinned: pinnedOrder.flatMap((id) => {
					const row = pinnedRows.get(id);
					return row === void 0 ? [] : [row];
				}),
				groups: remaining
			};
		}
		/**
		* Windowing math for the recent-sessions virtual list (fixed row stride).
		*
		* Clamps `scrollTop` into the valid range, then pads the visible row range
		* with `overscan` rows on both edges. Before the viewport has been measured
		* (`viewportHeight <= 0`) it still returns a small head window so the first
		* paint is never blank.
		*/
		function virtualWindow(scrollTop, viewportHeight, count, stride = 35, overscan = 4) {
			if (count <= 0 || stride <= 0) return {
				start: 0,
				end: 0
			};
			const height = Math.max(0, viewportHeight);
			const top = Math.min(Math.max(0, scrollTop), Math.max(0, count * stride - height));
			const first = Math.floor(top / stride);
			const last = height > 0 ? Math.floor((top + height) / stride) : first;
			return {
				start: Math.max(0, first - overscan),
				end: Math.min(count, last + 1 + overscan)
			};
		}
		function lastUsedOf(timestamps, fallback) {
			let newest;
			for (const ts of timestamps) if (newest === void 0 || ts > newest) newest = ts;
			if (newest !== void 0) return newest;
			if (fallback === void 0) return void 0;
			const created = Date.parse(fallback);
			return Number.isNaN(created) ? void 0 : created;
		}
		/** Derive first-level workspaces plus Ungrouped, newest session activity first. */
		function deriveWorkspaces(list, workspaces, archivedSessionIds) {
			const archived = new Set(archivedSessionIds);
			const accounted = /* @__PURE__ */ new Set();
			const result = workspaces.map((workspace) => {
				let count = 0;
				const timestamps = [];
				for (const id of workspace.sessionIds) {
					accounted.add(id);
					const summary = list.byId[id];
					if (summary !== void 0 && visible(summary, list.current, archived)) {
						count++;
						timestamps.push(summary.updatedAt);
					}
				}
				const lastUsedAt = lastUsedOf(timestamps, workspace.createdAt);
				return {
					key: workspace.workspaceId,
					title: workspace.title,
					path: workspace.path,
					createdAt: workspace.createdAt,
					...lastUsedAt === void 0 ? {} : { lastUsedAt },
					count,
					real: true
				};
			});
			let ungrouped = 0;
			const ungroupedTimestamps = [];
			for (const id of list.ids) {
				const summary = list.byId[id];
				if (summary !== void 0 && !accounted.has(id) && visible(summary, list.current, archived)) {
					ungrouped++;
					ungroupedTimestamps.push(summary.updatedAt);
				}
			}
			const ungroupedLastUsed = lastUsedOf(ungroupedTimestamps);
			result.push({
				key: UNGROUPED,
				title: "Ungrouped",
				count: ungrouped,
				real: false,
				...ungroupedLastUsed === void 0 ? {} : { lastUsedAt: ungroupedLastUsed }
			});
			result.sort((a, b) => (b.lastUsedAt ?? 0) - (a.lastUsedAt ?? 0) || String(a.key).localeCompare(String(b.key)));
			return result;
		}
		/** Derive the selected workspace's sessions in its canonical order. */
		function deriveWorkspaceSessions(key, list, workspaces, archivedSessionIds, pending) {
			const archived = new Set(archivedSessionIds);
			if (key === "__ya_ungrouped__") {
				const accounted = new Set(workspaces.flatMap((workspace) => workspace.sessionIds));
				return list.ids.map((id) => list.byId[id]).filter((summary) => summary !== void 0 && !accounted.has(summary.id) && visible(summary, list.current, archived)).sort((a, b) => b.updatedAt - a.updatedAt || String(a.id).localeCompare(String(b.id))).map((summary) => rowOf(summary, UNGROUPED, "Ungrouped", pending));
			}
			const workspace = workspaces.find((item) => item.workspaceId === key);
			if (workspace === void 0) return [];
			return workspace.sessionIds.map((id) => list.byId[id]).filter((summary) => summary !== void 0 && visible(summary, list.current, archived)).map((summary) => rowOf(summary, workspace.workspaceId, workspace.title, pending));
		}
		/** Format a local calendar date as `YYYY-MM-DD` (locale-agnostic, no padding surprises). */
		function localDateKey(year, month, day) {
			return `${year}-${month < 9 ? `0${month + 1}` : `${month + 1}`}-${day < 10 ? `0${day}` : `${day}`}`;
		}
		/** Whole-day difference between two local calendar dates (a - b) using UTC midnight. */
		function dayDiff(a, b) {
			const msA = Date.UTC(a.year, a.month, a.day);
			const msB = Date.UTC(b.year, b.month, b.day);
			return Math.round((msA - msB) / 864e5);
		}
		function groupByLocalDate(rows, timestampOf, compare, now) {
			if (rows.length === 0) return [];
			const nowDate = new Date(now);
			const today = {
				year: nowDate.getFullYear(),
				month: nowDate.getMonth(),
				day: nowDate.getDate()
			};
			const buckets = /* @__PURE__ */ new Map();
			for (const row of rows) {
				const ts = Math.min(timestampOf(row), now);
				const d = new Date(ts);
				const date = {
					year: d.getFullYear(),
					month: d.getMonth(),
					day: d.getDate()
				};
				const dateKey = localDateKey(date.year, date.month, date.day);
				let bucket = buckets.get(dateKey);
				if (bucket === void 0) {
					bucket = {
						dayOffset: Math.max(0, dayDiff(today, date)),
						rows: []
					};
					buckets.set(dateKey, bucket);
				}
				bucket.rows.push(row);
			}
			const groups = [];
			for (const [dateKey, bucket] of buckets) {
				bucket.rows.sort(compare);
				groups.push({
					dateKey,
					dayOffset: bucket.dayOffset,
					rows: bucket.rows
				});
			}
			groups.sort((a, b) => a.dayOffset - b.dayOffset || a.dateKey.localeCompare(b.dateKey));
			return groups;
		}
		/**
		* Derive the selected real workspace's sessions grouped by local calendar date.
		*
		* - Only real workspaces: `Ungrouped` falls back to {@link deriveWorkspaceSessions}.
		* - Groups are ordered by date descending; rows within a group by `updatedAt` descending.
		* - {@link visible} filter is reused (archived / subagent / blank visibility).
		* - Future timestamps clamp to today's bucket (`dayOffset` 0).
		* - `now` is the reference timestamp for "today"; pass `Date.now()` in production.
		*/
		function deriveWorkspaceSessionGroups(key, list, workspaces, archivedSessionIds, pending, now) {
			if (key === "__ya_ungrouped__") return [];
			const workspace = workspaces.find((item) => item.workspaceId === key);
			if (workspace === void 0) return [];
			const archived = new Set(archivedSessionIds);
			return groupByLocalDate(workspace.sessionIds.map((id) => list.byId[id]).filter((summary) => summary !== void 0 && visible(summary, list.current, archived)).map((summary) => rowOf(summary, workspace.workspaceId, workspace.title, pending)), (row) => row.updatedAt, (a, b) => b.updatedAt - a.updatedAt || String(a.id).localeCompare(String(b.id)), now);
		}
		/** Group root workspace rows by local calendar date of `lastUsedAt`; undated rows trail with empty `dateKey`. */
		function deriveWorkspaceGroups(rows, now) {
			const dated = [];
			const undated = [];
			for (const row of rows) if (row.lastUsedAt === void 0) undated.push(row);
			else dated.push(row);
			const groups = groupByLocalDate(dated, (row) => row.lastUsedAt ?? 0, (a, b) => (b.lastUsedAt ?? 0) - (a.lastUsedAt ?? 0) || String(a.key).localeCompare(String(b.key)), now);
			if (undated.length > 0) groups.push({
				dateKey: "",
				dayOffset: Number.POSITIVE_INFINITY,
				rows: [...undated]
			});
			return groups;
		}
		/** Case-insensitive local title/workspace matching used beside Host content search. */
		function localMatches(rows, query) {
			const normalized = query.trim().toLocaleLowerCase();
			if (normalized === "") return [];
			return rows.filter((row) => `${row.title}\n${row.workspaceTitle}`.toLocaleLowerCase().includes(normalized));
		}
		//#endregion
		//#region src/client/session-flags.ts
		const PINNED_KEY = "ya-workspace-sidebar:pinned";
		const UNREAD_KEY = "ya-workspace-sidebar:unread";
		/** Read one id array; malformed or absent entries resolve to empty. */
		function readIds(key) {
			try {
				const raw = window.localStorage.getItem(key);
				if (raw === null) return [];
				const parsed = JSON.parse(raw);
				if (!Array.isArray(parsed)) return [];
				return parsed.filter((value) => typeof value === "string");
			} catch {
				return [];
			}
		}
		/** Persist one id array; silently ignores quota or privacy-mode failures. */
		function writeIds(key, ids) {
			try {
				window.localStorage.setItem(key, JSON.stringify(ids));
			} catch {}
		}
		let pinnedOrder = readIds(PINNED_KEY);
		const pinnedListeners = /* @__PURE__ */ new Set();
		let unreadIds = readIds(UNREAD_KEY);
		const unreadListeners = /* @__PURE__ */ new Set();
		/** Current pinned order (newest pin first). */
		function getPinnedOrder() {
			return pinnedOrder;
		}
		/** Pin one session to the front, or unpin it when already pinned. */
		function togglePinned(id) {
			const next = pinnedOrder.includes(id) ? pinnedOrder.filter((item) => item !== id) : [id, ...pinnedOrder];
			pinnedOrder = next;
			writeIds(PINNED_KEY, next);
			for (const listener of [...pinnedListeners]) listener();
		}
		/** Subscribe to pinned changes; returns an unsubscribe disposer. */
		function subscribePinned(listener) {
			pinnedListeners.add(listener);
			return () => {
				pinnedListeners.delete(listener);
			};
		}
		/** Current unread set snapshot. */
		function getUnread() {
			return new Set(unreadIds);
		}
		/** Mark one session unread (idempotent). */
		function markUnread(id) {
			if (unreadIds.includes(id)) return;
			unreadIds = [...unreadIds, id];
			writeIds(UNREAD_KEY, unreadIds);
			for (const listener of [...unreadListeners]) listener();
		}
		/** Clear one session's unread mark (no-op, no notification, when already read). */
		function markRead(id) {
			if (!unreadIds.includes(id)) return;
			unreadIds = unreadIds.filter((item) => item !== id);
			writeIds(UNREAD_KEY, unreadIds);
			for (const listener of [...unreadListeners]) listener();
		}
		/** Subscribe to unread changes; returns an unsubscribe disposer. */
		function subscribeUnread(listener) {
			unreadListeners.add(listener);
			return () => {
				unreadListeners.delete(listener);
			};
		}
		//#endregion
		//#region src/client/settings.ts
		const STORAGE_KEY = "ya-workspace-sidebar:action-mode";
		const listeners = /* @__PURE__ */ new Set();
		let currentMode = loadMode();
		/** Read the stored preference, falling back to `archive` on any failure. */
		function loadMode() {
			try {
				return window.localStorage.getItem(STORAGE_KEY) === "delete" ? "delete" : "archive";
			} catch {
				return "archive";
			}
		}
		/** Persist the preference; silently ignores quota or privacy-mode failures. */
		function persistMode(mode) {
			try {
				window.localStorage.setItem(STORAGE_KEY, mode);
			} catch {}
		}
		/** Current action mode snapshot. */
		function getActionMode() {
			return currentMode;
		}
		/** Switch the action mode and notify subscribers. */
		function setActionMode(mode) {
			if (mode === currentMode) return;
			currentMode = mode;
			persistMode(mode);
			for (const listener of [...listeners]) listener();
		}
		/** Subscribe to action mode changes; returns an unsubscribe disposer. */
		function subscribeActionMode(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
		const RECENT_HEIGHT_KEY = "ya-workspace-sidebar:recent-height";
		const recentHeightListeners = /* @__PURE__ */ new Set();
		let currentRecentHeight = loadRecentHeight();
		function clampRecentHeight(height) {
			return Math.min(640, Math.max(70, Math.round(height)));
		}
		/** Read the stored height, falling back to `undefined` on any failure. */
		function loadRecentHeight() {
			try {
				const raw = window.localStorage.getItem(RECENT_HEIGHT_KEY);
				if (raw === null) return void 0;
				const parsed = Number(raw);
				return Number.isFinite(parsed) ? clampRecentHeight(parsed) : void 0;
			} catch {
				return;
			}
		}
		/** Persist the height (or clear the entry for `undefined`); failures ignored. */
		function persistRecentHeight(height) {
			try {
				if (height === void 0) window.localStorage.removeItem(RECENT_HEIGHT_KEY);
				else window.localStorage.setItem(RECENT_HEIGHT_KEY, String(height));
			} catch {}
		}
		/** Current recent-sessions viewport height preference, if the user set one. */
		function getRecentViewportHeight() {
			return currentRecentHeight;
		}
		/** Store (or clear with `undefined`) the height preference and notify subscribers. */
		function setRecentViewportHeight(height) {
			const next = height === void 0 ? void 0 : clampRecentHeight(height);
			if (next === currentRecentHeight) return;
			currentRecentHeight = next;
			persistRecentHeight(next);
			for (const listener of [...recentHeightListeners]) listener();
		}
		/** Subscribe to recent height changes; returns an unsubscribe disposer. */
		function subscribeRecentViewportHeight(listener) {
			recentHeightListeners.add(listener);
			return () => {
				recentHeightListeners.delete(listener);
			};
		}
		//#endregion
		//#region src/client/VirtualRecentList.tsx
		/** Fixed-stride virtual scroller for the global recent-sessions block. */
		/**
		* Renders `rows` inside a bounded, scrollable viewport while mounting only
		* the visible slice (plus overscan). The row stride is fixed
		* ({@link RECENT_ROW_STRIDE}), so windowing is pure arithmetic — no per-row
		* measurement — and the scroll position survives session-list updates.
		*/
		function VirtualRecentList({ rows, renderItem, ariaLabel, viewportRef, maxHeight }) {
			const viewportRefInternal = (0, react.useRef)(null);
			const frameRef = (0, react.useRef)(0);
			const [scrollTop, setScrollTop] = (0, react.useState)(0);
			const [viewportHeight, setViewportHeight] = (0, react.useState)(0);
			(0, react.useLayoutEffect)(() => {
				const el = viewportRefInternal.current;
				if (el === null) return;
				const observer = new ResizeObserver((entries) => {
					const entry = entries[0];
					if (entry !== void 0) setViewportHeight(entry.contentRect.height);
				});
				observer.observe(el);
				return () => {
					observer.disconnect();
				};
			}, []);
			(0, react.useEffect)(() => () => {
				if (frameRef.current !== 0) window.cancelAnimationFrame(frameRef.current);
			}, []);
			const handleScroll = () => {
				if (frameRef.current !== 0) return;
				frameRef.current = window.requestAnimationFrame(() => {
					frameRef.current = 0;
					const el = viewportRefInternal.current;
					if (el !== null) setScrollTop(el.scrollTop);
				});
			};
			const { start, end } = virtualWindow(scrollTop, viewportHeight, rows.length);
			const slice = [];
			for (let index = start; index < end; index += 1) {
				const row = rows[index];
				if (row !== void 0) slice.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ya-virtual-slot",
					style: { top: index * 35 },
					children: renderItem(row)
				}, row.id));
			}
			const attachViewport = (node) => {
				viewportRefInternal.current = node;
				viewportRef?.(node);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: attachViewport,
				className: "ya-recent-list ya-virtual-viewport",
				role: "tree",
				"aria-label": ariaLabel,
				style: maxHeight === void 0 ? void 0 : { maxHeight: `${maxHeight}px` },
				onScroll: handleScroll,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ya-virtual-canvas",
					style: { height: rows.length * 35 },
					children: slice
				})
			});
		}
		/**
		* Whether one row still needs the Host to fold its log for a title. Blank
		* Sessions have no log worth reading and rows the list already titled need
		* no read at all.
		* @param row - sidebar row to test.
		* @returns true when a Host fold would change what the row shows.
		*/
		function rowNeedsTitle(row) {
			return !row.blank && row.title === "";
		}
		/**
		* Create the bounded title backfill queue.
		*
		* One Session is asked for at most once per queue: a failed fold leaves the
		* row's localized fallback in place instead of retrying on every re-render,
		* and the next mount asks once more. Callers feed it what the browser shows —
		* one Host fold per listed Session is what made the first paint take minutes.
		* @param options - Host read and concurrency bound.
		* @returns the observable queue.
		*/
		function createTitleBackfill({ request, concurrency = 2 }) {
			if (!Number.isSafeInteger(concurrency) || concurrency < 1) throw new Error("title backfill concurrency must be a positive integer");
			const waiting = [];
			const asked = /* @__PURE__ */ new Set();
			let running = 0;
			let disposed = false;
			const pump = () => {
				while (!disposed && running < concurrency) {
					const next = waiting.shift();
					if (next === void 0) return;
					running += 1;
					request(next).catch(() => void 0).finally(() => {
						running -= 1;
						pump();
					});
				}
			};
			return {
				observe(rows) {
					if (disposed) return;
					let queued = false;
					for (const row of rows) {
						if (!rowNeedsTitle(row) || asked.has(row.id)) continue;
						asked.add(row.id);
						waiting.push(row.id);
						queued = true;
					}
					if (queued) pump();
				},
				dispose() {
					disposed = true;
					waiting.length = 0;
				},
				get queued() {
					return waiting.length;
				},
				get running() {
					return running;
				}
			};
		}
		//#endregion
		//#region src/client/WorkspaceSidebar.tsx
		/** Two-level workspace/session browser with a persistent global recent block. */
		const SEARCH_DEBOUNCE_MS = 250;
		const SEARCH_MAX = 500;
		/** Minimum height kept for the workspace browser below the recent block. */
		const MIN_WORKSPACE = 120;
		function sanitized(value) {
			return value.replaceAll("\0", "").slice(0, SEARCH_MAX);
		}
		function relativeTime(updatedAt, now, t) {
			const diff = Math.max(0, now - updatedAt);
			const minute = 6e4;
			if (diff < minute) return t("now");
			if (diff < 60 * minute) return t("minutes", { n: Math.floor(diff / minute) });
			if (diff < 1440 * minute) return t("hours", { n: Math.floor(diff / (60 * minute)) });
			if (diff < 43200 * minute) return t("days", { n: Math.floor(diff / (1440 * minute)) });
			if (diff < 525600 * minute) return t("months", { n: Math.floor(diff / (43200 * minute)) });
			return t("years", { n: Math.floor(diff / (525600 * minute)) });
		}
		/** Format a date group's localized title from its dayOffset and `YYYY-MM-DD` key. */
		function dateGroupLabel(group, now, t) {
			if (group.dayOffset === 0) return t("today");
			if (group.dayOffset === 1) return t("yesterday");
			const parts = group.dateKey.split("-");
			const year = Number(parts[0]);
			const month = Number(parts[1]);
			const day = Number(parts[2]);
			if (year === new Date(now).getFullYear()) return t("date", {
				m: month,
				d: day
			});
			return t("dateYear", {
				y: year,
				m: month,
				d: day
			});
		}
		/** Row status priority: interaction > running > unread > completed reminder. */
		function SessionStatus({ row, unread }) {
			if (row.pendingInteraction !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, { state: "warning" });
			if (row.running) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, { state: "ongoing" });
			if (unread) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "ya-unread-dot",
				"aria-hidden": "true"
			});
			if (row.completed) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, { state: "done" });
			return null;
		}
		/** Pinned-row marker (self-drawn pin glyph; color via the skin tokens). */
		function PinMark({ size = 12 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: "ya-pin-mark",
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					fill: "currentColor",
					d: "M9.8 1.2 14.8 6.2 13.4 7.6 12.7 6.9 9.6 10 9.9 12.1 8.4 13.6 5.6 10.8 2.5 13.9 1.4 12.8 4.5 9.7 1.7 6.9 3.2 5.4 5.3 5.7 8.4 2.6 7.7 1.9 3.1 1.2Z"
				})
			});
		}
		function SessionItem({ row, current, now, open, rename, fork, archive, t, context, actionMode, pinned, unread, paths, onOpenMenu, onReveal, onCopy, nodeRef }) {
			const [menuOpenButton, setMenuOpenButton] = (0, react.useState)(false);
			const [menuAt, setMenuAt] = (0, react.useState)(null);
			const menuOpen = menuOpenButton || menuAt !== null;
			const closeMenu = () => {
				setMenuOpenButton(false);
				setMenuAt(null);
			};
			const title = row.blank ? t("newSession") : row.title === "" ? t("untitled") : row.title;
			const isDelete = actionMode === "delete";
			const actionLabel = isDelete ? t("deleteSession") : t("archive");
			const actionIcon = isDelete ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconTrashOutlineRegular, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconArchiveOutlineRegular, { size: 16 });
			const hasCwd = row.cwd !== void 0;
			const pathsKnown = paths !== void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `ya-row${row.id === current ? " ya-selected" : ""}${menuOpen ? " ya-menu-open" : ""}${unread ? " ya-unread" : ""}${pinned ? " ya-pinned" : ""}`,
				ref: nodeRef,
				role: "treeitem",
				"aria-selected": row.id === current,
				onClick: () => {
					open(row.id);
				},
				onContextMenu: (event) => {
					if (row.blank) return;
					event.preventDefault();
					onOpenMenu(row);
					setMenuAt({
						x: event.clientX,
						y: event.clientY
					});
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ya-status-slot",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionStatus, {
							row,
							unread
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "ya-row-main",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "ya-row-line",
							children: [
								pinned && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PinMark, {}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ya-row-title",
									children: title
								}),
								!row.blank && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ya-row-meta ya-row-time",
									children: relativeTime(row.updatedAt, now, t)
								})
							]
						}), context === true && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "ya-search-workspace",
							children: row.workspaceTitle
						})]
					}),
					!row.blank && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ya-row-actions",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
							open: menuOpen,
							onClose: closeMenu,
							items: [
								{
									id: "pin",
									label: pinned ? t("unpin") : t("pin"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PinMark, { size: 14 })
								},
								{
									id: "rename",
									label: t("rename"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconEditOutlineRegular, {})
								},
								{
									id: "fork",
									label: t("fork"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconBranchOutlineRegular, {})
								},
								{
									id: "unread",
									label: unread ? t("markRead") : t("markUnread"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconClockOutlineRegular, {})
								},
								{
									type: "separator",
									id: "sep-manage"
								},
								{
									id: "reveal",
									label: t("revealInExplorer"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconFolderOpenOutlineRegular, {}),
									disabled: !hasCwd
								},
								{
									id: "copy-path",
									label: t("copyPath"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCopyOutlineRegular, {}),
									disabled: !hasCwd
								},
								{
									id: "copy-dir",
									label: t("copySessionDir"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCopyOutlineRegular, {}),
									disabled: !pathsKnown || paths?.dir == null
								},
								{
									id: "copy-log",
									label: t("copyLogPath"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCopyOutlineRegular, {}),
									disabled: !pathsKnown || paths?.log == null
								},
								{
									id: "copy-id",
									label: t("copySessionId"),
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconLinkOutlineRegular, {})
								},
								{
									type: "separator",
									id: "sep-archive"
								},
								{
									id: "archive",
									label: actionLabel,
									icon: actionIcon,
									danger: isDelete
								}
							],
							onSelect: (id) => {
								closeMenu();
								if (id === "pin") {
									togglePinned(row.id);
									return;
								}
								if (id === "unread") {
									if (unread) markRead(row.id);
									else markUnread(row.id);
									return;
								}
								if (id === "rename") {
									rename(row);
									return;
								}
								if (id === "fork") {
									fork(row.id);
									return;
								}
								if (id === "reveal" && row.cwd !== void 0) {
									onReveal(row.cwd);
									return;
								}
								if (id === "copy-path" && row.cwd !== void 0) {
									onCopy(row.cwd);
									return;
								}
								if (id === "copy-dir" && paths?.dir != null) {
									onCopy(paths.dir);
									return;
								}
								if (id === "copy-log" && paths?.log != null) {
									onCopy(paths.log);
									return;
								}
								if (id === "copy-id") {
									onCopy(row.id);
									return;
								}
								if (id === "archive") archive(row.id);
							},
							portal: true,
							...menuAt === null ? {
								closeOnPointerLeave: true,
								anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ya-icon-button",
									"aria-label": `${title} actions`,
									onClick: (event) => {
										event.stopPropagation();
										onOpenMenu(row);
										setMenuOpenButton((value) => !value);
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconEllipsisOutlineRegular, {})
								})
							} : {
								anchor: null,
								anchorPoint: menuAt,
								contextual: true
							}
						})
					})
				]
			});
		}
		function WorkspaceItem({ row, enter, create, reveal, copy, rename, remove, now, t }) {
			const [menuAt, setMenuAt] = (0, react.useState)(null);
			const hasPath = row.path !== void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `ya-row ya-workspace-row${menuAt !== null ? " ya-menu-open" : ""}`,
				role: "treeitem",
				onClick: enter,
				title: row.path,
				onContextMenu: (event) => {
					if (!row.real) return;
					event.preventDefault();
					setMenuAt({
						x: event.clientX,
						y: event.clientY
					});
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ya-status-slot",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconFolderCloseRegular, {})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "ya-row-main",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "ya-row-line",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ya-row-title",
								children: row.real ? row.title : t("ungrouped")
							}), row.lastUsedAt !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ya-row-meta ya-row-time",
								children: relativeTime(row.lastUsedAt, now, t)
							})]
						}), row.path !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "ya-workspace-path",
							children: row.path
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutlineMedium, {}),
					row.real && menuAt !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
						open: true,
						onClose: () => {
							setMenuAt(null);
						},
						items: [
							{
								id: "create",
								label: t("newSession"),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconPlusOutlineRegular, {})
							},
							{
								type: "separator",
								id: "sep-ws-paths"
							},
							{
								id: "reveal",
								label: t("revealInExplorer"),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconFolderOpenOutlineRegular, {}),
								disabled: !hasPath
							},
							{
								id: "copy-path",
								label: t("copyPath"),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCopyOutlineRegular, {}),
								disabled: !hasPath
							},
							{
								type: "separator",
								id: "sep-ws-manage"
							},
							{
								id: "rename",
								label: t("rename"),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconEditOutlineRegular, {})
							},
							{
								id: "delete",
								label: t("deleteWorkspace"),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconTrashOutlineRegular, {}),
								danger: true
							}
						],
						onSelect: (id) => {
							setMenuAt(null);
							if (id === "create") create();
							if (id === "reveal" && row.path !== void 0) {
								reveal(row.path);
								return;
							}
							if (id === "copy-path" && row.path !== void 0) {
								copy(row.path);
								return;
							}
							if (id === "rename") rename();
							if (id === "delete") remove();
						},
						portal: true,
						anchor: null,
						anchorPoint: menuAt,
						contextual: true
					})
				]
			});
		}
		/** Fill `sidebar.workspaces` with the replacement browser. */
		function WorkspaceSidebar(props) {
			const { wide, expandSidebar, useSessions, useSessionStatus, useCurrentSession, useWorkspaces, startSession, open, searchSessions, searchResultLimit, renameSession, forkSession, renameWorkspace, deleteWorkspace, archiveSession, createWorkspace, useDirectoryFlow, renderSlot, t, resolveSessionPaths, revealInExplorer, refreshSessionProjections, useStartFailure, dismissStartFailure } = props;
			const sessions = useSessions((state) => state);
			const current = useCurrentSession((value) => value);
			const sessionsView = (0, react.useMemo)(() => ({
				...sessions,
				current
			}), [sessions, current]);
			const workspaceState = useWorkspaces((state) => state);
			const workspaces = workspaceState.items;
			const archived = workspaceState.archivedSessionIds;
			const pendingInteractions = useSessionStatus((state) => state);
			const directoryFlowAvailable = useDirectoryFlow((value) => value);
			const [pinnedOrder, setPinnedOrder] = (0, react.useState)(() => getPinnedOrder());
			const [unreadSet, setUnreadSet] = (0, react.useState)(() => getUnread());
			(0, react.useEffect)(() => subscribePinned(() => {
				setPinnedOrder(getPinnedOrder());
			}), []);
			(0, react.useEffect)(() => subscribeUnread(() => {
				setUnreadSet(getUnread());
			}), []);
			const pathsCache = (0, react.useRef)(/* @__PURE__ */ new Map());
			const [, setPathsTick] = (0, react.useState)(0);
			const prefetchPaths = (row) => {
				if (row.blank || pathsCache.current.has(row.id)) return;
				pathsCache.current.set(row.id, {
					dir: null,
					log: null
				});
				resolveSessionPaths({
					sessionId: row.id,
					...row.cwd !== void 0 ? { cwd: row.cwd } : {}
				}).then((result) => {
					pathsCache.current.set(row.id, result);
					setPathsTick((tick) => tick + 1);
				}).catch(() => {});
			};
			const allRows = (0, react.useMemo)(() => deriveRecent(sessionsView, workspaces, archived, pendingInteractions, Number.MAX_SAFE_INTEGER), [
				archived,
				pendingInteractions,
				sessionsView,
				workspaces
			]);
			const recent = (0, react.useMemo)(() => applyPinned(allRows, pinnedOrder), [allRows, pinnedOrder]);
			const workspaceRows = (0, react.useMemo)(() => deriveWorkspaces(sessionsView, workspaces, archived), [
				archived,
				sessionsView,
				workspaces
			]);
			const now = Date.now();
			const workspaceGroups = (0, react.useMemo)(() => deriveWorkspaceGroups(workspaceRows, now), [workspaceRows, now]);
			const [selectedKey, setSelectedKey] = (0, react.useState)(null);
			const [direction, setDirection] = (0, react.useState)("forward");
			const [hasMounted, setHasMounted] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				setHasMounted(true);
			}, []);
			const observedCurrent = (0, react.useRef)(void 0);
			const initialized = (0, react.useRef)(false);
			(0, react.useEffect)(() => {
				if (initialized.current && observedCurrent.current === current) return;
				initialized.current = true;
				observedCurrent.current = current;
				if (current !== void 0) {
					setDirection("forward");
					setSelectedKey(workspaceKeyForSession(current, workspaces));
				}
			}, [current, workspaces]);
			(0, react.useEffect)(() => {
				if (selectedKey !== null && selectedKey !== "__ya_ungrouped__" && !workspaces.some((workspace) => workspace.workspaceId === selectedKey)) setSelectedKey(UNGROUPED);
			}, [selectedKey, workspaces]);
			const selectedWorkspace = selectedKey === null || selectedKey === "__ya_ungrouped__" ? void 0 : workspaces.find((workspace) => workspace.workspaceId === selectedKey);
			const levelGroups = (0, react.useMemo)(() => selectedKey !== null && selectedKey !== "__ya_ungrouped__" ? deriveWorkspaceSessionGroups(selectedKey, sessionsView, workspaces, archived, pendingInteractions, now) : [], [
				archived,
				pendingInteractions,
				sessionsView,
				workspaces,
				selectedKey,
				now
			]);
			const levelPinned = (0, react.useMemo)(() => extractPinnedGroups(levelGroups, pinnedOrder), [levelGroups, pinnedOrder]);
			const levelRows = (0, react.useMemo)(() => applyPinned(selectedKey === "__ya_ungrouped__" ? deriveWorkspaceSessions(UNGROUPED, sessionsView, workspaces, archived, pendingInteractions) : [], pinnedOrder), [
				archived,
				pendingInteractions,
				sessionsView,
				workspaces,
				selectedKey,
				pinnedOrder
			]);
			const levelEmpty = selectedKey === "__ya_ungrouped__" ? levelRows.length === 0 : levelGroups.every((g) => g.rows.length === 0);
			const [query, setQuery] = (0, react.useState)("");
			const normalizedQuery = sanitized(query).trim();
			const [remote, setRemote] = (0, react.useState)({
				query: "",
				status: "idle",
				items: [],
				hasMore: false
			});
			(0, react.useEffect)(() => {
				if (normalizedQuery === "") {
					setRemote({
						query: "",
						status: "idle",
						items: [],
						hasMore: false
					});
					return;
				}
				const controller = new AbortController();
				setRemote({
					query: normalizedQuery,
					status: "loading",
					items: [],
					hasMore: false
				});
				const timer = window.setTimeout(() => {
					searchSessions(normalizedQuery, controller.signal).then((result) => {
						if (!controller.signal.aborted) setRemote({
							query: normalizedQuery,
							status: "ready",
							items: result.items,
							hasMore: result.hasMore
						});
					}).catch(() => {
						if (!controller.signal.aborted) setRemote({
							query: normalizedQuery,
							status: "error",
							items: [],
							hasMore: false
						});
					});
				}, SEARCH_DEBOUNCE_MS);
				return () => {
					window.clearTimeout(timer);
					controller.abort();
				};
			}, [normalizedQuery, searchSessions]);
			const searchRows = (0, react.useMemo)(() => {
				if (normalizedQuery === "") return [];
				const byId = new Map(localMatches(allRows, normalizedQuery).map((row) => [row.id, row]));
				if (remote.query === normalizedQuery) for (const item of remote.items) {
					const row = allRows.find((candidate) => candidate.id === item.sessionId);
					if (row !== void 0) byId.set(row.id, row);
				}
				return [...byId.values()].slice(0, searchResultLimit);
			}, [
				allRows,
				normalizedQuery,
				remote,
				searchResultLimit
			]);
			const rowsById = (0, react.useMemo)(() => {
				const index = /* @__PURE__ */ new Map();
				for (const row of allRows) index.set(row.id, row);
				for (const row of levelRows) index.set(row.id, row);
				for (const group of levelGroups) for (const row of group.rows) index.set(row.id, row);
				for (const row of levelPinned.pinned) index.set(row.id, row);
				for (const group of levelPinned.groups) for (const row of group.rows) index.set(row.id, row);
				for (const row of searchRows) index.set(row.id, row);
				return index;
			}, [
				allRows,
				levelRows,
				levelGroups,
				levelPinned,
				searchRows
			]);
			const rowsByIdRef = (0, react.useRef)(rowsById);
			rowsByIdRef.current = rowsById;
			const backfill = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const queue = createTitleBackfill({ request: refreshSessionProjections });
				backfill.current = queue;
				return () => {
					queue.dispose();
					backfill.current = null;
				};
			}, [refreshSessionProjections]);
			const titleObserver = (0, react.useRef)(null);
			const titleNodes = (0, react.useRef)(/* @__PURE__ */ new WeakMap());
			(0, react.useEffect)(() => {
				if (typeof IntersectionObserver === "undefined") return;
				const observer = new IntersectionObserver((entries) => {
					const shown = [];
					for (const entry of entries) {
						if (!entry.isIntersecting) continue;
						const id = titleNodes.current.get(entry.target);
						if (id === void 0) continue;
						observer.unobserve(entry.target);
						const row = rowsByIdRef.current.get(id);
						if (row !== void 0) shown.push(row);
					}
					if (shown.length > 0) backfill.current?.observe(shown);
				}, { rootMargin: "200px 0px" });
				titleObserver.current = observer;
				return () => {
					observer.disconnect();
					titleObserver.current = null;
				};
			}, []);
			const titleRefs = (0, react.useRef)(/* @__PURE__ */ new Map());
			const titleRef = (row) => {
				const cached = titleRefs.current.get(row.id);
				if (cached !== void 0) return cached;
				const attach = (node) => {
					if (node === null) return;
					if (!rowNeedsTitle(rowsByIdRef.current.get(row.id) ?? row)) return;
					titleNodes.current.set(node, row.id);
					titleObserver.current?.observe(node);
				};
				titleRefs.current.set(row.id, attach);
				return attach;
			};
			const [pickerOpen, setPickerOpen] = (0, react.useState)(false);
			const pickerAnchor = (0, react.useRef)(null);
			const [recentCollapsed, setRecentCollapsed] = (0, react.useState)(false);
			const [workspaceRename, setWorkspaceRename] = (0, react.useState)(null);
			const [sessionRename, setSessionRename] = (0, react.useState)(null);
			const [renameDraft, setRenameDraft] = (0, react.useState)("");
			const [renameError, setRenameError] = (0, react.useState)(null);
			const [busy, setBusy] = (0, react.useState)(false);
			const [deleteTarget, setDeleteTarget] = (0, react.useState)(null);
			const [actionMode, setActionModeState] = (0, react.useState)(() => getActionMode());
			const [sessionDeleteTarget, setSessionDeleteTarget] = (0, react.useState)(null);
			const startFailure = useStartFailure((value) => value);
			(0, react.useEffect)(() => subscribeActionMode(() => setActionModeState(getActionMode())), []);
			const [recentHeight, setRecentHeight] = (0, react.useState)(() => getRecentViewportHeight());
			const [recentResizing, setRecentResizing] = (0, react.useState)(false);
			(0, react.useEffect)(() => subscribeRecentViewportHeight(() => {
				setRecentHeight(getRecentViewportHeight());
			}), []);
			const bodyRef = (0, react.useRef)(null);
			const recentBlockRef = (0, react.useRef)(null);
			const breadcrumbRef = (0, react.useRef)(null);
			const resizerRef = (0, react.useRef)(null);
			const recentViewportRef = (0, react.useRef)(null);
			const recentDrag = (0, react.useRef)(null);
			/** Effective max-height base and the largest height that keeps MIN_WORKSPACE visible. */
			const measureRecentBounds = () => {
				const viewport = recentViewportRef.current;
				const body = bodyRef.current;
				const resizer = resizerRef.current;
				if (viewport === null || body === null || resizer === null) return null;
				const computed = Number.parseFloat(window.getComputedStyle(viewport).maxHeight);
				const base = Number.isFinite(computed) ? computed : viewport.clientHeight;
				const breadcrumb = breadcrumbRef.current;
				const block = recentBlockRef.current;
				const chrome = (block !== null ? block.offsetHeight : 0) - viewport.clientHeight + (breadcrumb !== null ? breadcrumb.offsetHeight : 0) + resizer.offsetHeight;
				return {
					base,
					max: Math.max(70, Math.round(body.clientHeight - chrome - MIN_WORKSPACE))
				};
			};
			const beginRecentResize = (event) => {
				if (event.button !== 0 || !event.isPrimary) return;
				const bounds = measureRecentBounds();
				if (bounds === null) return;
				event.preventDefault();
				recentDrag.current = {
					pointerId: event.pointerId,
					startY: event.clientY,
					startHeight: bounds.base,
					max: bounds.max,
					moved: false
				};
				resizerRef.current?.setPointerCapture(event.pointerId);
				document.body.style.cursor = "row-resize";
				document.body.style.userSelect = "none";
				setRecentResizing(true);
			};
			const moveRecentResize = (event) => {
				const drag = recentDrag.current;
				const viewport = recentViewportRef.current;
				if (drag === null || viewport === null || event.pointerId !== drag.pointerId) return;
				drag.moved = true;
				const next = Math.round(Math.min(drag.max, Math.max(70, drag.startHeight + event.clientY - drag.startY)));
				viewport.style.maxHeight = `${next}px`;
			};
			const endRecentResize = (event) => {
				const drag = recentDrag.current;
				if (drag === null) return;
				recentDrag.current = null;
				const resizer = resizerRef.current;
				if (resizer !== null && resizer.hasPointerCapture(event.pointerId)) resizer.releasePointerCapture(event.pointerId);
				document.body.style.cursor = "";
				document.body.style.userSelect = "";
				setRecentResizing(false);
				if (!drag.moved) return;
				const viewport = recentViewportRef.current;
				if (viewport === null) return;
				const written = Number.parseFloat(viewport.style.maxHeight);
				if (!Number.isFinite(written)) return;
				const height = Math.round(written);
				setRecentHeight(height);
				setRecentViewportHeight(height);
			};
			const keyRecentResize = (event) => {
				if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
				event.preventDefault();
				const bounds = measureRecentBounds();
				if (bounds === null) return;
				const delta = event.key === "ArrowUp" ? -35 : 35;
				const next = Math.round(Math.min(bounds.max, Math.max(70, (recentHeight ?? bounds.base) + delta)));
				setRecentHeight(next);
				setRecentViewportHeight(next);
			};
			const resetRecentHeight = () => {
				const viewport = recentViewportRef.current;
				if (viewport !== null) viewport.style.maxHeight = "";
				setRecentHeight(void 0);
				setRecentViewportHeight(void 0);
			};
			const beginWorkspaceRename = (row) => {
				setWorkspaceRename(row);
				setRenameDraft(row.title);
				setRenameError(null);
			};
			const beginSessionRename = (row) => {
				setSessionRename(row);
				setRenameDraft(row.title);
				setRenameError(null);
			};
			const closeRename = () => {
				if (!busy) {
					setWorkspaceRename(null);
					setSessionRename(null);
					setRenameError(null);
				}
			};
			const commitRename = () => {
				const title = renameDraft.trim();
				if (title === "" || busy) return;
				setBusy(true);
				(workspaceRename !== null && workspaceRename.key !== "__ya_ungrouped__" ? renameWorkspace(workspaceRename.key, title) : sessionRename !== null ? renameSession(sessionRename.id, title) : Promise.resolve()).then(() => {
					setWorkspaceRename(null);
					setSessionRename(null);
				}).catch((reason) => {
					setRenameError(reason instanceof Error ? reason.message : String(reason));
				}).finally(() => {
					setBusy(false);
				});
			};
			const confirmDelete = () => {
				if (deleteTarget === null || deleteTarget.key === "__ya_ungrouped__" || busy) return;
				setBusy(true);
				deleteWorkspace(deleteTarget.key).then(() => {
					setDeleteTarget(null);
				}).catch((reason) => {
					setRenameError(reason instanceof Error ? reason.message : String(reason));
				}).finally(() => {
					setBusy(false);
				});
			};
			const archive = (id) => {
				if (actionMode === "delete") {
					const row = allRows.find((candidate) => candidate.id === id) ?? levelRows.find((candidate) => candidate.id === id) ?? levelGroups.flatMap((g) => g.rows).find((candidate) => candidate.id === id) ?? recent.find((candidate) => candidate.id === id);
					setSessionDeleteTarget(row ?? {
						id,
						title: "",
						blank: false,
						running: false,
						completed: false,
						updatedAt: 0,
						workspaceKey: "__ya_ungrouped__",
						workspaceTitle: ""
					});
					setRenameError(null);
					return;
				}
				archiveSession(id).catch((reason) => {
					console.warn("session archive rejected:", reason);
				});
			};
			const confirmSessionDelete = () => {
				if (sessionDeleteTarget === null || busy) return;
				setBusy(true);
				archiveSession(sessionDeleteTarget.id).then(() => {
					setSessionDeleteTarget(null);
				}).catch((reason) => {
					setRenameError(reason instanceof Error ? reason.message : String(reason));
				}).finally(() => {
					setBusy(false);
				});
			};
			const toggleActionMode = () => {
				setActionMode(actionMode === "archive" ? "delete" : "archive");
			};
			const fork = (id) => {
				forkSession(id);
			};
			const openRow = (id) => {
				markRead(id);
				open(id);
			};
			const reveal = (cwd) => {
				revealInExplorer(cwd);
			};
			const copy = (text) => {
				(0, _deepseek_ai_dsh_client_ui_primitives.writeClipboard)(text);
			};
			const sessionItem = (row, context = false) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionItem, {
				row,
				current,
				now,
				open: openRow,
				rename: beginSessionRename,
				fork,
				archive,
				t,
				context,
				actionMode,
				pinned: pinnedOrder.includes(row.id),
				unread: unreadSet.has(row.id),
				paths: pathsCache.current.get(row.id),
				onOpenMenu: prefetchPaths,
				nodeRef: titleRef(row),
				onReveal: reveal,
				onCopy: copy
			}, row.id);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-ya-workspace-sidebar": true,
				className: wide ? "" : "ya-rail",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ya-section-header",
						children: [
							wide && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ya-section-title",
								children: t("workspaces")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `ya-icon-button ya-action-mode-toggle${actionMode === "delete" ? " ya-action-mode-delete" : ""}`,
								"aria-label": t("toggleActionMode"),
								"aria-pressed": actionMode === "delete",
								title: actionMode === "delete" ? t("deleteMode") : t("archiveMode"),
								onClick: (event) => {
									event.stopPropagation();
									toggleActionMode();
								},
								children: actionMode === "delete" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconTrashOutlineRegular, { size: wide ? 16 : 18 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconArchiveOutlineRegular, { size: wide ? 16 : 18 })
							}),
							directoryFlowAvailable && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								ref: pickerAnchor,
								type: "button",
								className: "ya-icon-button",
								"aria-label": t("addWorkspace"),
								onClick: () => {
									setPickerOpen((value) => !value);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconProjectAddOutlineRegular, { size: wide ? 16 : 18 })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkspacePickFlow, {
								t,
								open: pickerOpen,
								anchorRef: pickerAnchor,
								useWorkspaces,
								createWorkspace,
								useDirectoryFlow,
								renderDirectoryFlow: (owner) => renderSlot("sidebar.workspaces.directoryFlow", owner),
								addOnly: true,
								side: "right",
								onPick: (workspaceId) => {
									setPickerOpen(false);
									startSession(workspaceId);
								},
								onClose: () => {
									setPickerOpen(false);
								}
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ya-search",
						onClick: () => {
							if (!wide) expandSidebar();
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ya-search-icon",
								"aria-label": t("search"),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconSearchOutlineRegular, { size: wide ? 14 : 18 })
							}),
							wide && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: "ya-search-input",
								value: query,
								maxLength: SEARCH_MAX,
								placeholder: t("searchPlaceholder"),
								onChange: (event) => {
									setQuery(sanitized(event.target.value));
								}
							}),
							wide && query !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ya-icon-button",
								"aria-label": t("clearSearch"),
								onClick: () => {
									setQuery("");
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCloseFillMedium, {})
							})
						]
					}),
					startFailure !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ya-start-failure",
						role: "alert",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "ya-start-failure-text",
							title: startFailure,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ya-start-failure-title",
								children: t("createFailed")
							}), startFailure]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ya-icon-button",
							"aria-label": t("dismiss"),
							onClick: () => {
								dismissStartFailure();
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCloseFillMedium, {})
						})]
					}),
					wide && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						ref: bodyRef,
						className: "ya-body",
						children: normalizedQuery !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ya-scroll",
							role: "tree",
							"aria-label": t("search"),
							children: [
								searchRows.map((row) => sessionItem(row, true)),
								remote.status === "loading" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ya-status",
									children: t("searching")
								}),
								remote.status === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ya-status ya-warning",
									children: t("searchUnavailable")
								}),
								remote.status !== "loading" && searchRows.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ya-empty",
									children: t("noMatches")
								})
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								ref: recentBlockRef,
								className: `ya-recent${recentCollapsed ? " ya-recent-collapsed" : ""}`,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ya-block-label",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("recent") }), recent.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `ya-block-label-toggle${recentCollapsed ? " ya-collapsed" : ""}`,
										"aria-label": recentCollapsed ? t("expand") : t("collapse"),
										"aria-expanded": !recentCollapsed,
										onClick: (event) => {
											event.stopPropagation();
											setRecentCollapsed((value) => !value);
										},
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutlineMedium, {})
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ya-recent-list-wrap",
									children: recent.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "ya-empty",
										children: t("noSessions")
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(VirtualRecentList, {
										rows: recent,
										ariaLabel: t("recent"),
										renderItem: (row) => sessionItem(row, true),
										viewportRef: (node) => {
											recentViewportRef.current = node;
										},
										maxHeight: recentHeight
									})
								})]
							}),
							!recentCollapsed && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								ref: resizerRef,
								className: `ya-recent-resizer${recentResizing ? " ya-resizing" : ""}`,
								role: "separator",
								"aria-orientation": "horizontal",
								"aria-label": t("resizeRecent"),
								"aria-valuenow": recentHeight,
								tabIndex: 0,
								onPointerDown: beginRecentResize,
								onPointerMove: moveRecentResize,
								onPointerUp: endRecentResize,
								onPointerCancel: endRecentResize,
								onDoubleClick: resetRecentHeight,
								onKeyDown: keyRecentResize
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								ref: breadcrumbRef,
								className: "ya-breadcrumb",
								children: selectedKey === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ya-crumb",
									children: t("workspaces")
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ya-crumb",
										onClick: () => {
											setDirection("backward");
											setSelectedKey(null);
										},
										children: t("workspaces")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutlineMedium, {}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ya-crumb",
										children: selectedKey === "__ya_ungrouped__" ? t("ungrouped") : selectedWorkspace?.title
									}),
									selectedKey !== "__ya_ungrouped__" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ya-icon-button",
										"aria-label": t("newSession"),
										onClick: () => {
											startSession(selectedKey);
										},
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconPlusOutlineRegular, {})
									})
								] })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ya-scroll",
								role: "tree",
								"aria-label": selectedKey === null ? t("workspaces") : t("sessions"),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: hasMounted ? `ya-level-enter-${direction}` : void 0,
									children: [
										selectedKey === null ? workspaceGroups.flatMap((group) => [...group.dateKey === "" ? [] : [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "ya-date-group-label",
											role: "separator",
											children: dateGroupLabel(group, now, t)
										}, `ws-group-${group.dateKey}`)], ...group.rows.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkspaceItem, {
											row,
											enter: () => {
												setDirection("forward");
												setSelectedKey(row.key);
											},
											create: () => {
												if (row.key !== "__ya_ungrouped__") startSession(row.key);
											},
											reveal,
											copy,
											rename: () => {
												beginWorkspaceRename(row);
											},
											remove: () => {
												setDeleteTarget(row);
												setRenameError(null);
											},
											now,
											t
										}, row.key))]) : selectedKey === "__ya_ungrouped__" ? levelRows.map((row) => sessionItem(row, false)) : [
											...levelPinned.pinned.length > 0 ? [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "ya-date-group-label",
												role: "separator",
												children: t("pinnedGroup")
											}, "group-pinned")] : [],
											...levelPinned.pinned.map((row) => sessionItem(row, false)),
											...levelPinned.groups.flatMap((group) => [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "ya-date-group-label",
												role: "separator",
												children: dateGroupLabel(group, now, t)
											}, `group-${group.dateKey}`), ...group.rows.map((row) => sessionItem(row, false))])
										],
										selectedKey === null && workspaceRows.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "ya-empty",
											children: t("noWorkspaces")
										}),
										selectedKey !== null && levelEmpty && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "ya-empty",
											children: t("noSessions")
										})
									]
								}, selectedKey ?? "root")
							})
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: workspaceRename !== null || sessionRename !== null,
						onClose: closeRename,
						closeLabel: t("cancel"),
						title: workspaceRename !== null ? t("renameWorkspace") : t("renameSession"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: busy,
							onClick: closeRename,
							children: t("cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "primary",
							disabled: busy || renameDraft.trim() === "",
							onClick: commitRename,
							children: t("rename")
						})] }),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: "ya-rename-input",
							value: renameDraft,
							autoFocus: true,
							disabled: busy,
							"aria-label": workspaceRename !== null ? t("workspaceName") : t("sessionName"),
							onChange: (event) => {
								setRenameDraft(event.target.value);
								setRenameError(null);
							}
						}), renameError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ya-error",
							role: "alert",
							children: renameError
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: deleteTarget !== null,
						onClose: () => {
							if (!busy) setDeleteTarget(null);
						},
						closeLabel: t("cancel"),
						title: t("deleteWorkspace"),
						description: deleteTarget === null ? void 0 : t("deleteDescription", { name: deleteTarget.title }),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: busy,
							onClick: () => {
								setDeleteTarget(null);
							},
							children: t("cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: busy,
							onClick: confirmDelete,
							children: t("deleteWorkspace")
						})] }),
						children: renameError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ya-error",
							role: "alert",
							children: renameError
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: sessionDeleteTarget !== null,
						onClose: () => {
							if (!busy) setSessionDeleteTarget(null);
						},
						closeLabel: t("cancel"),
						title: t("deleteSessionTitle"),
						description: t("deleteSessionConfirm"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: busy,
							onClick: () => {
								setSessionDeleteTarget(null);
							},
							children: t("cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: busy,
							onClick: confirmSessionDelete,
							children: t("deleteSession")
						})] }),
						children: renameError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ya-error",
							role: "alert",
							children: renameError
						})
					})
				]
			});
		}
		//#endregion
		//#region src/client/index.ts
		/**
		* Services required by the replacement client entries. `remote` and
		* `remote:directoryPicker` feed the uiWorkspace stand-in's directory picking.
		*/
		const inject = [
			"slots",
			"sessions",
			"workspaces",
			"locale",
			"remote",
			"remote:directoryPicker",
			"layout",
			"uiSession:sessionStatus"
		];
		/** Register the sidebar browser and conversation hero picker. */
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "ya-workspace-sidebar: dictionaries");
			ctx.effect(() => {
				let dispose;
				const sync = () => {
					dispose?.();
					dispose = void 0;
					const store = ctx.get("betterLocale");
					if (store !== void 0) dispose = store.register(NS, dicts);
				};
				sync();
				const unsubscribe = ctx.locale.subscribe(sync);
				return () => {
					unsubscribe();
					dispose?.();
				};
			}, "ya-workspace-sidebar: better-locale override dicts");
			ctx.effect(installStyles, "ya-workspace-sidebar: styles");
			const flowSource = (name) => ({
				getSnapshot: () => ctx.slots.entries(name).length > 0,
				subscribe: (listener) => ctx.slots.subscribe(name, listener)
			});
			const sidebarFlow = flowSource("sidebar.workspaces.directoryFlow");
			const pickerFlow = flowSource("conversation.hero.workspace.directoryFlow");
			const createWorkspace = (input) => ctx.workspaces.create(input);
			const navigation = new YaWorkspaceNavigation(ctx, ctx.remote.directoryPicker, ctx.workspaces, ctx.sessions);
			ctx.slots.provideRoot({ hooks: { workspaces: ctx.workspaces.list } });
			const currentSession = {
				getSnapshot: () => navigation.currentSessionId,
				subscribe: (listener) => navigation.subscribeSelection(listener)
			};
			const startFailure = {
				getSnapshot: () => navigation.getStartFailure(),
				subscribe: (listener) => navigation.subscribeStartFailure(listener)
			};
			const searchSessions = async (query, signal) => {
				const items = [];
				let hasMore = false;
				for await (const frame of ctx.sessions.searchStream({ query }, signal)) if (frame.type === "matches") items.push(...frame.items);
				else if (frame.type === "done") hasMore = frame.hasMore;
				return {
					items,
					hasMore
				};
			};
			const sidebarInjected = () => ({
				startSession: (workspaceId) => {
					navigation.startSession(workspaceId);
				},
				open: (sessionId) => {
					navigation.openSession(sessionId);
				},
				searchSessions,
				searchResultLimit: ctx.sessions.searchResultLimit,
				renameSession: async (sessionId, title) => {
					const session = ctx.sessions.binding(sessionId)?.session;
					if (session === void 0) throw new Error(`unknown session "${sessionId}"`);
					const result = await session.rename(title);
					if (!result.ok) throw new Error(result.error.message);
				},
				forkSession: (sessionId) => {
					navigation.forkSession(sessionId).catch(() => {});
				},
				renameWorkspace: async (workspaceId, title) => {
					await ctx.workspaces.rename(workspaceId, title);
				},
				deleteWorkspace: async (workspaceId) => {
					await ctx.workspaces.delete(workspaceId);
				},
				archiveSession: async (sessionId) => {
					await navigation.archiveSession(sessionId);
				},
				insertSessionBefore: async (workspaceId, sessionId, beforeSessionId) => {
					await ctx.workspaces.insertSessionBefore(workspaceId, sessionId, beforeSessionId);
				},
				createWorkspace,
				refreshSessionProjections: (sessionId) => ctx.sessions.refreshProjections(sessionId),
				resolveSessionPaths: async (input) => {
					try {
						const response = await fetch("/ya-workspace-sidebar/paths", {
							method: "POST",
							headers: { "content-type": "application/json" },
							body: JSON.stringify(input)
						});
						if (!response.ok) return {
							dir: null,
							log: null
						};
						return await response.json();
					} catch {
						return {
							dir: null,
							log: null
						};
					}
				},
				revealInExplorer: async (cwd) => {
					try {
						await fetch("/ya-workspace-sidebar/reveal", {
							method: "POST",
							headers: { "content-type": "application/json" },
							body: JSON.stringify({ path: cwd })
						});
					} catch (reason) {
						console.warn("reveal request rejected:", reason);
					}
				},
				dismissStartFailure: () => {
					navigation.dismissStartFailure();
				},
				hooks: {
					directoryFlow: sidebarFlow,
					currentSession,
					startFailure
				}
			});
			const pickerInjected = () => ({
				createWorkspace,
				hooks: { directoryFlow: pickerFlow }
			});
			ctx.slots.inject("sidebar.workspaces", () => ctx.slots.register({
				name: "sidebar.workspaces",
				children: {
					"sidebar.workspaces.directoryFlow": {
						kind: "single",
						scope: "root"
					},
					"workspace.picker.directoryFlow": {
						kind: "single",
						scope: "root"
					}
				},
				inject: sidebarInjected,
				locale: NS
			}, WorkspaceSidebar));
			ctx.slots.inject("conversation.hero.workspace", () => ctx.slots.register({
				name: "conversation.hero.workspace",
				children: { "conversation.hero.workspace.directoryFlow": {
					kind: "single",
					scope: "root"
				} },
				inject: pickerInjected,
				locale: NS
			}, WorkspacePicker));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map