import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal} from '@angular/core/rxjs-interop'
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifsServices } from '../../services/gifs.services';
import { GifsList } from "../../components/gifs-list/gifs-list";

@Component({
  selector: 'app-gif-history',
  imports: [GifsList],
  templateUrl: './gif-history.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class GifHistory {

  gifService = inject(GifsServices);

  query = toSignal(
    inject(ActivatedRoute).params.pipe(map((params)=> params['query']))
  );

  gifsByKey = computed(()=>{
    return this.gifService.getHistoryGifs(this.query())
  })
}
