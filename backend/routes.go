package main

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func getPlaces(c *gin.Context) {
	page, _ := strconv.Atoi(c.Query("page"))
	limit, _ := strconv.Atoi(c.Query("limit"))
	if page < 1 {
		page = 1
	}
	if limit < 1 {
		limit = 10
	}
	offset := (page - 1) * limit

	var places []Place
	if err := db.Limit(limit).Offset(offset).Find(&places).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Ошибка запроса"})
		return
	}
	c.JSON(http.StatusOK, places)
}

func createPlace(c *gin.Context) {
	var place Place
	if err := c.ShouldBindJSON(&place); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	// Валидация (добавьте validator)
	if place.Name == "" || place.Category == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Обязательные поля"})
		return
	}
	place.Geom = "POINT(" + strconv.FormatFloat(place.Lng, 'f', -1, 64) + " " + strconv.FormatFloat(place.Lat, 'f', -1, 64) + ")"
	if err := db.Create(&place).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Ошибка создания"})
		return
	}
	c.JSON(http.StatusCreated, place)
}

func updatePlace(c *gin.Context) {
	id, _ := strconv.Atoi(c.Param("id"))
	var place Place
	if err := db.First(&place, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Не найдено"})
		return
	}
	if err := c.ShouldBindJSON(&place); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	db.Save(&place)
	c.JSON(http.StatusOK, place)
}

func deletePlace(c *gin.Context) {
	id, _ := strconv.Atoi(c.Param("id"))
	db.Delete(&Place{}, id)
	c.JSON(http.StatusOK, gin.H{"message": "Удалено"})
}

func createSuggestion(c *gin.Context) {
	var sug Suggestion
	if err := c.ShouldBindJSON(&sug); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	db.Create(&sug)
	c.JSON(http.StatusCreated, sug)
}

func getStats(c *gin.Context) {
	var count int64
	db.Model(&Place{}).Count(&count)
	// Больше stats, напр. популярные
	c.JSON(http.StatusOK, gin.H{"total_places": count})
}
