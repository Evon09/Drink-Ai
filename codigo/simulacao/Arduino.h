// Um Arduino de mentira, só com o que a biblioteca usa. Serve ao simula.cpp e a mais nada.
#pragma once
#include <cstdint>
#include <cstdio>
#include <cstdarg>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <string>
#include <algorithm>
#include <functional>
using std::max; using std::min;
#define HIGH 1
#define LOW 0
#define INPUT 1
#define OUTPUT 3
#define INPUT_PULLUP 5
#define INPUT_PULLDOWN 9
#define PULLDOWN 8
#define OUTPUT_OPEN_DRAIN 0x13
#define PI 3.14159265358979
#define constrain(a,l,h) ((a)<(l)?(l):((a)>(h)?(h):(a)))
void pinMode(int,int); void digitalWrite(int,int); int digitalRead(int);
void delay(uint32_t); void delayMicroseconds(uint32_t); uint32_t micros(); uint32_t millis();
struct String { std::string s; String(const char*c=""):s(c){} String&operator+=(char c){s+=c;return *this;} void trim(){} size_t length()const{return s.size();} long toInt()const{return atol(s.c_str());} const char*c_str()const{return s.c_str();} bool operator==(const char*o)const{return s==o;} char operator[](int i)const{return s[i];} };
struct Ser { int available(){return 0;} int read(){return -1;} void begin(int){} void println(const char*c=""){ if(fala) puts(c);} int printf(const char*f,...){ if(!fala) return 0; va_list a; va_start(a,f); int r=vprintf(f,a); va_end(a); return r;} bool fala=false; };
extern Ser Serial;
