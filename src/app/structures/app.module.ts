import {TodoCardComponent} from '../todos/card/todo.card.component';
import {ListasComponent} from '../listas/listas.component';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {NgModule} from '@angular/core';
import {ReactiveFormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {CodigoArchivoComponent} from '../codigo-archivo/codigo-archivo.component';
import {RouterModule} from '@angular/router';
import {routers} from './routers';
import {AngularFireModule} from 'angularfire2';
import {AngularFireAuthModule} from 'angularfire2/auth';
import {AngularFirestoreModule} from 'angularfire2/firestore';
import {environment} from '../../environments/environment';

import {AppComponent} from '../../base/app.component';
import {HomeComponent} from '../home/home.component';
import {LoginComponent} from '../login/login.component';
import {RegistroComponent} from '../registro/registro.component';
import {InformacionPaginaComponent} from '../informacion-pagina/informacion-pagina.component';
import {TransferHttpCacheModule} from '@nguniversal/common';

@NgModule({
  declarations: [
    ListasComponent,
    TodoCardComponent,
    AppComponent,
    HomeComponent,
    LoginComponent,
    RegistroComponent,
    InformacionPaginaComponent,
    CodigoArchivoComponent,
  ],
  imports: [
    BrowserModule.withServerTransition({appId: 'my-app'}),
    BrowserAnimationsModule,
    RouterModule.forRoot(routers),
    HttpClientModule,
    ReactiveFormsModule,
    TransferHttpCacheModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFireAuthModule,
    AngularFirestoreModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
