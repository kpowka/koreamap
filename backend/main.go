package main

import (
	"log"
	"os"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var db *gorm.DB

func main() {
	dsn := os.Getenv("DB_URL")
	var err error
	db, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Не удалось подключиться к БД: ", err)
	}

	// Автомиграция (для dev, в prod используйте goose)
	db.AutoMigrate(&Place{}, &User{}, &Suggestion{})

	r := gin.Default()
	r.Use(cors.Default()) // CORS для всех

	// Маршруты
	r.GET("/api/places", getPlaces)
	r.POST("/api/places", authMiddleware, createPlace)
	r.PUT("/api/places/:id", authMiddleware, updatePlace)
	r.DELETE("/api/places/:id", authMiddleware, deletePlace)
	r.POST("/api/auth/login", login)
	r.POST("/api/suggestions", createSuggestion)
	r.GET("/api/stats", authMiddleware, getStats)

	r.Run(":8000")
}
