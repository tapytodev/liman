---
version: 1
name: Liman Psikoloji
description: Sıcak toprak tonları, organik şekiller ve sakin tipografi ile "güvenli liman" hissi veren bir wellness magazin estetiği.
colors:
  primary: "#9C5B3F"
  secondary: "#C8A27A"
  tertiary: "#8FA68E"
  neutral: "#7A6E63"
  surface: "#F7F1E8"
  surface-muted: "#EEE4D3"
  on-surface: "#2E2620"
  on-surface-muted: "#6B5F54"
  outline: "#D9CCB6"
  error: "#B4533A"
typography:
  display-lg:
    family: "Fraunces"
    weight: 400
    size: "4rem"
    line-height: "1.05"
    letter-spacing: "-0.02em"
  headline-lg:
    family: "Fraunces"
    weight: 400
    size: "2.5rem"
    line-height: "1.15"
    letter-spacing: "-0.01em"
  headline-md:
    family: "Fraunces"
    weight: 500
    size: "1.75rem"
    line-height: "1.25"
  body-lg:
    family: "Inter"
    weight: 400
    size: "1.125rem"
    line-height: "1.7"
  body-md:
    family: "Inter"
    weight: 400
    size: "1rem"
    line-height: "1.65"
  label-md:
    family: "Inter"
    weight: 500
    size: "0.875rem"
    line-height: "1.4"
    letter-spacing: "0.04em"
rounded:
  sm: "0.375rem"
  md: "0.75rem"
  lg: "1.5rem"
  full: "9999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "3rem"
  xl: "6rem"
---

## Overview
Liman Psikoloji, bir terapi merkezinin dijital karşılığıdır: sakin, samimi, yargılamayan. Estetik, bir wellness magazininin sayfalarını andırır — bol beyaz alan, doğal ışıkta çekilmiş fotoğraflar, el çizimi organik şekiller. Klişe psikoloji görselleri (beyin, bulut, beyaz koltuk) yasaktır.

## Colors
Palet toprak tonlarına dayanır. `primary` soluk terracotta/kil tonu (#9C5B3F), düğmeler ve vurgular için. `secondary` sıcak bej (#C8A27A) yumuşak ikincil yüzeyler için. `tertiary` soft adaçayı yeşili (#8FA68E) doğa hissi için. `surface` krem (#F7F1E8) ana zemin; `surface-muted` (#EEE4D3) bölüm ayrımları için. `on-surface` koyu kahve (#2E2620) — saf siyah yerine.

## Typography
Başlıklar `Fraunces` — yumuşak hatlı, opsiyonel italik bir serif. Gövde `Inter` — okunaklı, sakin. Display boyutları büyük olsun (4rem hero), ama line-height geniş ve harf aralığı sıkı tutulur. Hiçbir yerde tüm büyük harf "shout" stili yok.

## Layout
Asimetrik editorial grid. Geniş kenar boşlukları (6-10rem section padding). Hero split layout: solda büyük serif başlık + CTA, sağda yuvarlatılmış (rounded-lg) doğal ışıkta fotoğraf. Kartlar yumuşak `rounded-lg` köşeli, ince border (`outline`), gölge yok — sadece ince çizgi ve `surface-muted` arka plan ile derinlik. Bölümler arası organik SVG şekiller (yaprak, dalga) dekoratif eleman olarak.

## Elevation & Depth
Gölge yok. Derinlik için: ince `outline` border, `surface` vs `surface-muted` arası açıklık farkı, hafif blur yok. Kartlar düz ama sıcak.

## Shapes
Yumuşak `rounded-lg` (1.5rem) köşeler kartlarda. Butonlar `rounded-full` — pebble/taş gibi. Görseller `rounded-lg`. Köşeler asla keskin (sm hariç).

## Do's and Don'ts
**Do:** Doğal ışık fotoğrafları (mekan, doğa, eller). Bol beyaz alan. Serif başlık + sans gövde. Yumuşak fade animasyonlar (300-600ms).
**Don't:** Beyin/bulut/koltuk ikonları. Saf siyah/beyaz. Keskin gölgeler. Hızlı/sert animasyonlar. Stok terapi fotoğrafları (kanepede oturan çift). Lucide ikonları başlık olarak büyütme.
