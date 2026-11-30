import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { SharedService } from '../../../../shared/shared.service';
import { MovimentoFinanceiroReceita } from '../../../domain/movimento-financeiro.domain';
import { MovimentoFinanceiroService } from '../movimento-financeiro.service';
import { MovimentoFinanceiroFormComponent } from './movimento-financeiro-form.component';

describe('MovimentoFinanceiroFormComponent', () => {
  let fixture: ComponentFixture<MovimentoFinanceiroFormComponent>;
  let component: MovimentoFinanceiroFormComponent;
  let sharedService: jasmine.SpyObj<SharedService>;
  let movimentoFinanceiroService: jasmine.SpyObj<MovimentoFinanceiroService>;

  beforeEach(async () => {
    sharedService = jasmine.createSpyObj<SharedService>('SharedService', [
      'comboboxPeriodoVigente',
      'comboboxDescricaoReceita',
      'comboboxCarteira',
      'saveShow',
      'warningShow'
    ]);
    sharedService.comboboxPeriodoVigente.and.returnValue(of([]));
    sharedService.comboboxDescricaoReceita.and.returnValue(of([]));
    sharedService.comboboxCarteira.and.returnValue(of([]));

    movimentoFinanceiroService = jasmine.createSpyObj<MovimentoFinanceiroService>(
      'MovimentoFinanceiroService',
      ['salvarReceita']
    );

    await TestBed.configureTestingModule({
      imports: [MovimentoFinanceiroFormComponent],
      providers: [
        { provide: SharedService, useValue: sharedService },
        { provide: MovimentoFinanceiroService, useValue: movimentoFinanceiroService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MovimentoFinanceiroFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve salvar uma receita válida e atualizar o formulário com a resposta', () => {
    const resposta: MovimentoFinanceiroReceita = {
      id: 10,
      numeroDocumento: 'NF-10',
      dataReceita: '2026-11-30',
      dataRecebimento: '2026-11-30',
      statusRecebimento: 'PENDENTE',
      tipoRecebimento: 'PIX',
      formaRecebimento: 'À vista',
      valor: 150,
      observacao: 'Receita de teste',
      receita: true,
      userId: 1,
      carteiraId: 2,
      periodoId: 3,
      descricaoReceitaId: 4,
      descricaoReceita: 'Serviço'
    };
    movimentoFinanceiroService.salvarReceita.and.returnValue(of(resposta));
    component.movFinForm.patchValue({
      numeroDocumento: 'NF-10',
      valor: 150,
      receita: false,
      userId: null
    });

    component.salvarMovimentoFinanceiro();

    expect(movimentoFinanceiroService.salvarReceita).toHaveBeenCalledOnceWith(
      jasmine.objectContaining({
        numeroDocumento: 'NF-10',
        valor: 150,
        receita: true,
        userId: 1
      })
    );
    expect(component.movFinForm.value).toEqual(jasmine.objectContaining(resposta));
    expect(sharedService.saveShow).toHaveBeenCalledOnceWith('Registro Salvo', 'Sucesso!');
  });

  it('não deve salvar quando o formulário é inválido', () => {
    component.movFinForm.setErrors({ invalido: true });

    component.salvarMovimentoFinanceiro();

    expect(movimentoFinanceiroService.salvarReceita).not.toHaveBeenCalled();
    expect(sharedService.saveShow).not.toHaveBeenCalled();
  });
});
