package route

import (
	"net/http"

	"omniroute/internal/gateway"
)

const MaxDuration = 300

func GET(w http.ResponseWriter, r *http.Request) {
	gateway.ServeV1(w, r, ParamValues(r, "path"))
}

func POST(w http.ResponseWriter, r *http.Request) {
	gateway.ServeV1(w, r, ParamValues(r, "path"))
}

func PUT(w http.ResponseWriter, r *http.Request) {
	gateway.ServeV1(w, r, ParamValues(r, "path"))
}

func PATCH(w http.ResponseWriter, r *http.Request) {
	gateway.ServeV1(w, r, ParamValues(r, "path"))
}

func DELETE(w http.ResponseWriter, r *http.Request) {
	gateway.ServeV1(w, r, ParamValues(r, "path"))
}

func OPTIONS(w http.ResponseWriter, r *http.Request) {
	gateway.ServeV1(w, r, ParamValues(r, "path"))
}

func HEAD(w http.ResponseWriter, r *http.Request) {
	gateway.ServeV1(w, r, ParamValues(r, "path"))
}
