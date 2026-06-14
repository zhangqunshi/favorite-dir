use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FavoriteItem {
    pub id: String,
    pub name: String,
    pub path: String,
    #[serde(rename = "type")]
    pub item_type: ItemType,
    pub pinned: bool,
    pub order: i32,
    pub created_at: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum ItemType {
    File,
    Dir,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AppConfig {
    pub animal: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub theme: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub float_window_enabled: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub float_pos: Option<Position>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub main_window_size: Option<WindowSize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub locale: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Position {
    pub x: f64,
    pub y: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WindowSize {
    pub width: f64,
    pub height: f64,
}

impl FavoriteItem {
    pub fn new(path: String, name: String, item_type: ItemType, order: i32) -> Self {
        Self {
            id: Uuid::new_v4().to_string(),
            name,
            path,
            item_type,
            pinned: false,
            order,
            created_at: std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap_or_default()
                .as_millis() as i64,
        }
    }
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            animal: "rabbit".to_string(),
            theme: Some("system".to_string()),
            float_window_enabled: None,
            float_pos: None,
            main_window_size: None,
            locale: None,
        }
    }
}
