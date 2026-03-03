package main

import "gorm.io/gorm"

type Place struct {
	gorm.Model
	Name        string  `json:"name" gorm:"not null"`
	Category    string  `json:"category" gorm:"not null"`
	Lat         float64 `json:"lat" gorm:"not null"`
	Lng         float64 `json:"lng" gorm:"not null"`
	Description string  `json:"description"`
	Rating      float64 `json:"rating" gorm:"default:0"`
	ViewCount   int     `json:"view_count" gorm:"default:0"`
	PhotoURL    string  `json:"photo_url"`
	Geom        string  `gorm:"type:geometry(POINT,4326)"` // PostGIS
}

type User struct {
	gorm.Model
	Username string `json:"username" gorm:"unique"`
	Password string `json:"password"` // Хэшированный
	Role     string `json:"role" gorm:"default:admin"`
}

type Suggestion struct {
	gorm.Model
	Name        string  `json:"name"`
	Category    string  `json:"category"`
	Lat         float64 `json:"lat"`
	Lng         float64 `json:"lng"`
	Description string  `json:"description"`
	Status      string  `json:"status" gorm:"default:pending"`
}
