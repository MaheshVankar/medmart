import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Album } from './album/album';
import { Product } from './product/product';
import { Offer } from './offer/offer';
import { Faq } from './faq/faq';
import { Policies } from './policies/policies';
import { Footer } from './footer/footer';
import { Copywrite } from './copywrite/copywrite';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Hero, Album, Product, Offer, Faq, Policies, Footer, Copywrite],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('rgrid');
}
