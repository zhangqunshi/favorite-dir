use std::collections::HashMap;
use std::sync::LazyLock;

static TRANSLATIONS: LazyLock<HashMap<&'static str, HashMap<&'static str, &'static str>>> =
    LazyLock::new(|| {
        let mut m: HashMap<&'static str, HashMap<&'static str, &'static str>> = HashMap::new();

        m.insert("zh", {
            let mut h = HashMap::new();
            h.insert("showWindow", "显示主界面");
            h.insert("hideWindow", "隐藏主界面");
            h.insert("about", "关于 FavoriteDir");
            h.insert("aboutDesc", "轻量级本地目录管理工具\n完全离线运行，保护你的隐私");
            h.insert("quit", "退出");
            h
        });

        m.insert("zh-Hant", {
            let mut h = HashMap::new();
            h.insert("showWindow", "顯示主界面");
            h.insert("hideWindow", "隱藏主界面");
            h.insert("about", "關於 FavoriteDir");
            h.insert("aboutDesc", "輕量級本地目錄管理工具\n完全離線運行，保護你的隱私");
            h.insert("quit", "離開");
            h
        });

        m.insert("en", {
            let mut h = HashMap::new();
            h.insert("showWindow", "Show Window");
            h.insert("hideWindow", "Hide Window");
            h.insert("about", "About FavoriteDir");
            h.insert("aboutDesc", "A lightweight local directory manager\nFully offline, your privacy is protected");
            h.insert("quit", "Quit");
            h
        });

        m.insert("ja", {
            let mut h = HashMap::new();
            h.insert("showWindow", "メイン画面を表示");
            h.insert("hideWindow", "メイン画面を隠す");
            h.insert("about", "FavoriteDirについて");
            h.insert("aboutDesc", "軽量なローカルディレクトリ管理ツール\n完全オフライン、プライバシーを保護");
            h.insert("quit", "終了");
            h
        });

        m.insert("ko", {
            let mut h = HashMap::new();
            h.insert("showWindow", "메인 화면 표시");
            h.insert("hideWindow", "메인 화면 숨기기");
            h.insert("about", "FavoriteDir 정보");
            h.insert("aboutDesc", "가벼운 로컬 디렉토리 관리 도구\n완전 오프라인, 개인정보 보호");
            h.insert("quit", "종료");
            h
        });

        m.insert("fr", {
            let mut h = HashMap::new();
            h.insert("showWindow", "Afficher la fenêtre");
            h.insert("hideWindow", "Masquer la fenêtre");
            h.insert("about", "À propos de FavoriteDir");
            h.insert("aboutDesc", "Un gestionnaire de répertoires local léger\nEntièrement hors ligne, votre vie privée est protégée");
            h.insert("quit", "Quitter");
            h
        });

        m.insert("de", {
            let mut h = HashMap::new();
            h.insert("showWindow", "Hauptfenster anzeigen");
            h.insert("hideWindow", "Hauptfenster verstecken");
            h.insert("about", "Über FavoriteDir");
            h.insert("aboutDesc", "Ein leichtgewichtiger lokaler Ordner-Manager\nVöllig offline, Ihre Privatsphäre ist geschützt");
            h.insert("quit", "Beenden");
            h
        });

        m.insert("es", {
            let mut h = HashMap::new();
            h.insert("showWindow", "Mostrar ventana");
            h.insert("hideWindow", "Ocultar ventana");
            h.insert("about", "Acerca de FavoriteDir");
            h.insert("aboutDesc", "Un gestor de directorios local ligero\nCompletamente fuera de línea, tu privacidad protegida");
            h.insert("quit", "Salir");
            h
        });

        m.insert("pt", {
            let mut h = HashMap::new();
            h.insert("showWindow", "Mostrar janela");
            h.insert("hideWindow", "Ocultar janela");
            h.insert("about", "Sobre FavoriteDir");
            h.insert("aboutDesc", "Um gerenciador de diretórios local leve\nCompletamente offline, sua privacidade protegida");
            h.insert("quit", "Sair");
            h
        });

        m.insert("hi", {
            let mut h = HashMap::new();
            h.insert("showWindow", "मुख्य विंडो दिखाएं");
            h.insert("hideWindow", "मुख्य विंडो छुपाएं");
            h.insert("about", "FavoriteDir के बारे में");
            h.insert("aboutDesc", "एक हल्का स्थानीय निर्देशिका प्रबंधक\nपूरी तरह से ऑफ़लाइन, आपकी गोपनीयता सुरक्षित");
            h.insert("quit", "बाहर निकलें");
            h
        });

        m.insert("ar", {
            let mut h = HashMap::new();
            h.insert("showWindow", "إظهار النافذة");
            h.insert("hideWindow", "إخفاء النافذة");
            h.insert("about", "حول FavoriteDir");
            h.insert("aboutDesc", "مدير أدلة محلي خفيف الوزن\nغير متصل بالإنترنت تمامًا، خصوصيتك محمية");
            h.insert("quit", "خروج");
            h
        });

        m
    });

/// Look up a translation key for the given locale.
/// Falls back to the key itself if not found.
pub fn tr(locale: &str, key: &str) -> String {
    // Try exact locale match first (e.g. "zh-Hant")
    if let Some(locale_map) = TRANSLATIONS.get(locale) {
        if let Some(val) = locale_map.get(key) {
            return val.to_string();
        }
    }
    // Try short locale prefix (e.g. "zh" from "zh-CN", "zh-Hans")
    let short = &locale[..2.min(locale.len())];
    if let Some(locale_map) = TRANSLATIONS.get(short) {
        if let Some(val) = locale_map.get(key) {
            return val.to_string();
        }
    }
    // Fallback to English
    if let Some(en_map) = TRANSLATIONS.get("en") {
        if let Some(val) = en_map.get(key) {
            return val.to_string();
        }
    }
    key.to_string()
}
