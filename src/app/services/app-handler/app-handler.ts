/*
 * Lets set a status message to show on pages.
 */
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StateProps } from '@interfaces/state-props';

@Injectable({
  providedIn: 'root',
})
export class AppHandler {
  private title = new BehaviorSubject<string>('');
  title$ = this.title.asObservable();
  private statusMessage = new BehaviorSubject<StateProps>(this.emptyState());
  statusMessage$ = this.statusMessage.asObservable();

  setTitle(title: string) {
    this.title.next(title);
  }

  setStatusMessage(status: StateProps) {
    /*
    Usefull icons:
        ✅ 🟢
        👍	Pulgar arriba	Aprobación, gusto, éxito, de acuerdo.
        💯	Signo de 100 puntos	Puntaje perfecto, "Lo has clavado", éxito total.
        🌟	Estrella brillante	Éxito, calidad superior, logro.
        🎉	Trompeta de fiesta	Celebración, logro, éxito de un proceso.
        🏆	Copa de trofeo	Victoria, gran logro, éxito.
        ✨	Destellos	Mejora, magia, algo que ha salido muy bien.
        ✔️	Marca de verificación (más simple)	Correcto, finalizado.
        💚	Corazón verde	Éxito, salud, bienestar, sentimiento positivo.
        ⚠️	Señal de advertencia (triángulo con signo de exclamación)	Precaución, alerta no crítica, aviso general, algo que revisar.
        🟡	Círculo amarillo	Indicador de estado "en espera" o "precaución".
        🔔	Campana de aviso	Notificación, recordatorio, alerta suave.
        💡	Bombilla / Idea	Aviso de algo nuevo, información, pista.
        🚧	Señal de obra/construcción	En desarrollo, no disponible temporalmente, precaución.
        ❕	Signo de exclamación blanco (en fondo rojo o amarillo, dependiendo de la plataforma)	Énfasis, aviso importante.
        🚸	Señal de cruce escolar (niños)	Precaución, zona de peligro o cuidado especial.
        🔎	Lupa / Búsqueda	Necesidad de revisión o inspección, investigar.
        ❌	Cruz de multiplicación o X de error	Error, fallo, incorrecto, cancelar.
        🚫	Señal de prohibido	Acceso denegado, no permitido, prohibición.
        🛑	Señal de Stop	Alto, detener proceso, crítico.
        🚨	Luz de ambulancia/alarma	Alerta crítica, emergencia, peligro.
        🔥	Fuego	Error grave ("on fire"), problema activo, peligro.
        🔴	Círculo rojo	Punto de error, indicador de actividad crítica.
        ❗	Signo de exclamación rojo	Advertencia, ¡cuidado!, ¡importante!
        🚫	Símbolo de no (barra diagonal)	No disponible, no existe, invalidado.
        💢	Símbolo de rabia/enojo	Fracaso, error frustrante.
        🗑️	Contenedor de basura	Eliminar, borrar, error de archivo.
        ⚠️	Señal de advertencia (triángulo)	Precaución, alerta menor (no crítico).
        🔨	Martillo y llave inglesa	Fix o corregir errores ("Bug fix").
    */
    switch (status.state) {
      case 'success':
        status.message = `▷ ${status.message} ◁ 💚`;
        status.styleClasses = 'text-green-700 bg-green-100';
        break;
      case 'info':
        status.message = `▷ ${status.message} ◁`;
        status.styleClasses = 'text-blue-700 bg-cyan-100';
        break;
      case 'warning':
        status.message = `▷ ${status.message} ◁ ⚠️`;
        status.styleClasses = 'text-yellow-700 bg-yellow-100';
        break;
      case 'error':
        status.message = `▷ ${status.message} ◁ 🚨`;
        status.styleClasses = 'text-red-700 bg-red-100';
        break;
      default:
        console.log('status.handler > statusMessage: status.state is unknown');
    }

    this.statusMessage.next(status);
  }

  emptyState(): StateProps {
    return {
      state: 'info',
      message: '',
    };
  }
}
