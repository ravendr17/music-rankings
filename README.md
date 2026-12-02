# Music Rankings

A personal full-stack web app for tracking and ranking the songs I 
listen to each month. It replaces my older Java Swing app, rebuilt as a
web app with a relational database.

## Tech Stack
- Frontend: React, Vite, Tailwind CSS
- Backend: ASP.NET Core Web API
- Database: PostgreSQL

## Features
- Input monthly listening reports (song titles, artists, play counts)
- View song rankings filtered by month, year, or all-time
- Rankings sorted by play count
- Visualize monthly listening hours over time as a line chart

## Background
I use Musicolet as my music player on my phone. Every end of the month it 
generates a summary of my top 10 most-played songs, including song titles, 
artists, play counts, total listening hours, and the month and year.

In May 2025, I built a Java Swing app to manually enter and track 
these records, using JSON files as database.

A year later in 2026, I rebuilt the entire project using React, .NET, and a
Postgres database.