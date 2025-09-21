import { Component } from '@angular/core';
import { ContentWithHeader } from "../../shared/components/content-with-header/content-with-header";
import { FooterTopContent } from "./components/footer-top-content/footer-top-content";

@Component({
  selector: 'app-footer',
  imports: [ContentWithHeader, FooterTopContent],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {

}
