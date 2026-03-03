-- +goose Up
CREATE TABLE places (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    lat DOUBLE PRECISION NOT NULL,
    lng DOUBLE PRECISION NOT NULL,
    description TEXT,
    rating DOUBLE PRECISION DEFAULT 0,
    view_count INTEGER DEFAULT 0,
    photo_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);
SELECT AddGeometryColumn ('public','places','geom',4326,'POINT',2);
UPDATE places SET geom = ST_SetSRID(ST_MakePoint(lng, lat), 4326);
CREATE INDEX idx_places_geom ON places USING GIST (geom);

-- +goose Down
DROP TABLE places;