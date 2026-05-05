import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
  templateUrl: './home.page.html',
})
export class HomePage implements OnInit {

  harcamalar: any[] = [];

  yeni = {
    ad: '',
    tutar: null,
    kategori: ''
  };

  ngOnInit() {
    const data = localStorage.getItem('harcamalar');
    if (data) {
      this.harcamalar = JSON.parse(data);
    }
  }

  ekle() {
    if (!this.yeni.ad || !this.yeni.tutar || !this.yeni.kategori) {
      alert("Bu alanı boş bırakma");
      return;
    }

    this.harcamalar.push({...this.yeni});

    localStorage.setItem('harcamalar', JSON.stringify(this.harcamalar));

    this.yeni = { ad: '', tutar: null, kategori: '' };
  }

  sil(index: number) {
    this.harcamalar.splice(index, 1);
    localStorage.setItem('harcamalar', JSON.stringify(this.harcamalar));
  }

  toplamHarcama() {
    let t = 0;

    for (let h of this.harcamalar) {
      t = t + Number(h.tutar);
    }

    return t;
  }

  harcamaSil(index: number) {
  
    let kontrol = confirm("Silmek istiyor musun?");
  
    if (kontrol) {
    
      this.harcamalar.splice(index, 1);
      localStorage.setItem('harcamalar', JSON.stringify(this.harcamalar)); 
  }

}

}