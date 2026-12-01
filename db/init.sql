create database if not exists gamesdb;
use gamesdb;

create table if not exists games(
    id integer primary key auto_increment,
    title varchar(30) not null unique,
    publisher varchar(30) not null,
    genre varchar(30) not null,
    rating decimal(5,2) not null,
    year integer not null,
    created_at timestamp default current_timestamp()
);

insert into games(title, publisher, genre) values
("Bloodborne", "Bandai Namco", "Action RPG", 9.5, 2015),
("GTA VI", "Rockstar Games", "Action Adventure", 8.5, 2026),
("TES VI Sentinel", "Bethesda Softworks", "Action RPG", 7.5, 2027);
